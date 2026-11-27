/* CargoTrace Frontend v1.0 - Laravel Blade + vanilla JavaScript, connected to the existing Sanctum API. */
(() => {
  'use strict';

  const API = '/api';
  const ROOT = document.getElementById('app');
  const TOKEN_KEY = 'cargotrace_access_token';
  const USER_KEY = 'cargotrace_user';
  const STATUS_FLOW = ['CREATED', 'BOOKED', 'PICKED_UP', 'IN_TRANSIT', 'DELIVERED'];
  const EXCEPTION_TYPES = ['CUSTOMS_HOLD', 'WEATHER_DELAY', 'PORT_CONGESTION', 'DAMAGED', 'MISROUTED', 'DOCUMENTATION_ISSUE'];
  const COUNTRY_OPTIONS = [["AF","Afghanistan"],["AL","Albania"],["DZ","Algeria"],["AS","American Samoa"],["AD","Andorra"],["AO","Angola"],["AI","Anguilla"],["AQ","Antarctica"],["AG","Antigua and Barbuda"],["AR","Argentina"],["AM","Armenia"],["AW","Aruba"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaijan"],["BS","Bahamas"],["BH","Bahrain"],["BD","Bangladesh"],["BB","Barbados"],["BY","Belarus"],["BE","Belgium"],["BZ","Belize"],["BJ","Benin"],["BM","Bermuda"],["BT","Bhutan"],["BO","Bolivia"],["BQ","Bonaire, Sint Eustatius and Saba"],["BA","Bosnia and Herzegovina"],["BW","Botswana"],["BV","Bouvet Island"],["BR","Brazil"],["IO","British Indian Ocean Territory"],["BN","Brunei Darussalam"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["CV","Cabo Verde"],["KH","Cambodia"],["CM","Cameroon"],["CA","Canada"],["KY","Cayman Islands"],["CF","Central African Republic"],["TD","Chad"],["CL","Chile"],["CN","China"],["CX","Christmas Island"],["CC","Cocos (Keeling) Islands"],["CO","Colombia"],["KM","Comoros"],["CG","Congo"],["CD","Congo, The Democratic Republic of the"],["CK","Cook Islands"],["CR","Costa Rica"],["HR","Croatia"],["CU","Cuba"],["CW","Curaçao"],["CY","Cyprus"],["CZ","Czechia"],["CI","Côte d'Ivoire"],["DK","Denmark"],["DJ","Djibouti"],["DM","Dominica"],["DO","Dominican Republic"],["EC","Ecuador"],["EG","Egypt"],["SV","El Salvador"],["GQ","Equatorial Guinea"],["ER","Eritrea"],["EE","Estonia"],["SZ","Eswatini"],["ET","Ethiopia"],["FK","Falkland Islands (Malvinas)"],["FO","Faroe Islands"],["FJ","Fiji"],["FI","Finland"],["FR","France"],["GF","French Guiana"],["PF","French Polynesia"],["TF","French Southern Territories"],["GA","Gabon"],["GM","Gambia"],["GE","Georgia"],["DE","Germany"],["GH","Ghana"],["GI","Gibraltar"],["GR","Greece"],["GL","Greenland"],["GD","Grenada"],["GP","Guadeloupe"],["GU","Guam"],["GT","Guatemala"],["GG","Guernsey"],["GN","Guinea"],["GW","Guinea-Bissau"],["GY","Guyana"],["HT","Haiti"],["HM","Heard Island and McDonald Islands"],["VA","Holy See (Vatican City State)"],["HN","Honduras"],["HK","Hong Kong"],["HU","Hungary"],["IS","Iceland"],["IN","India"],["ID","Indonesia"],["IR","Iran"],["IQ","Iraq"],["IE","Ireland"],["IM","Isle of Man"],["IL","Israel"],["IT","Italy"],["JM","Jamaica"],["JP","Japan"],["JE","Jersey"],["JO","Jordan"],["KZ","Kazakhstan"],["KE","Kenya"],["KI","Kiribati"],["KP","North Korea"],["KR","South Korea"],["KW","Kuwait"],["KG","Kyrgyzstan"],["LA","Laos"],["LV","Latvia"],["LB","Lebanon"],["LS","Lesotho"],["LR","Liberia"],["LY","Libya"],["LI","Liechtenstein"],["LT","Lithuania"],["LU","Luxembourg"],["MO","Macao"],["MG","Madagascar"],["MW","Malawi"],["MY","Malaysia"],["MV","Maldives"],["ML","Mali"],["MT","Malta"],["MH","Marshall Islands"],["MQ","Martinique"],["MR","Mauritania"],["MU","Mauritius"],["YT","Mayotte"],["MX","Mexico"],["FM","Micronesia, Federated States of"],["MD","Moldova"],["MC","Monaco"],["MN","Mongolia"],["ME","Montenegro"],["MS","Montserrat"],["MA","Morocco"],["MZ","Mozambique"],["MM","Myanmar"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Netherlands"],["NC","New Caledonia"],["NZ","New Zealand"],["NI","Nicaragua"],["NE","Niger"],["NG","Nigeria"],["NU","Niue"],["NF","Norfolk Island"],["MK","North Macedonia"],["MP","Northern Mariana Islands"],["NO","Norway"],["OM","Oman"],["PK","Pakistan"],["PW","Palau"],["PS","Palestine, State of"],["PA","Panama"],["PG","Papua New Guinea"],["PY","Paraguay"],["PE","Peru"],["PH","Philippines"],["PN","Pitcairn"],["PL","Poland"],["PT","Portugal"],["PR","Puerto Rico"],["QA","Qatar"],["RO","Romania"],["RU","Russian Federation"],["RW","Rwanda"],["RE","Réunion"],["BL","Saint Barthélemy"],["SH","Saint Helena, Ascension and Tristan da Cunha"],["KN","Saint Kitts and Nevis"],["LC","Saint Lucia"],["MF","Saint Martin (French part)"],["PM","Saint Pierre and Miquelon"],["VC","Saint Vincent and the Grenadines"],["WS","Samoa"],["SM","San Marino"],["ST","Sao Tome and Principe"],["SA","Saudi Arabia"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leone"],["SG","Singapore"],["SX","Sint Maarten (Dutch part)"],["SK","Slovakia"],["SI","Slovenia"],["SB","Solomon Islands"],["SO","Somalia"],["ZA","South Africa"],["GS","South Georgia and the South Sandwich Islands"],["SS","South Sudan"],["ES","Spain"],["LK","Sri Lanka"],["SD","Sudan"],["SR","Suriname"],["SJ","Svalbard and Jan Mayen"],["SE","Sweden"],["CH","Switzerland"],["SY","Syria"],["TW","Taiwan"],["TJ","Tajikistan"],["TZ","Tanzania"],["TH","Thailand"],["TL","Timor-Leste"],["TG","Togo"],["TK","Tokelau"],["TO","Tonga"],["TT","Trinidad and Tobago"],["TN","Tunisia"],["TM","Turkmenistan"],["TC","Turks and Caicos Islands"],["TV","Tuvalu"],["TR","Türkiye"],["UG","Uganda"],["UA","Ukraine"],["AE","United Arab Emirates"],["GB","United Kingdom"],["US","United States"],["UM","United States Minor Outlying Islands"],["UY","Uruguay"],["UZ","Uzbekistan"],["VU","Vanuatu"],["VE","Venezuela"],["VN","Vietnam"],["VG","Virgin Islands, British"],["VI","Virgin Islands, U.S."],["WF","Wallis and Futuna"],["EH","Western Sahara"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabwe"],["AX","Åland Islands"]];
  const state = {
    token: sessionStorage.getItem(TOKEN_KEY) || '',
    user: null,
    page: 'dashboard',
    pageTitle: 'Dashboard',
    pageData: null,
    selectedShipment: null,
    selectedBooking: null,
    currentPage: 1,
    filters: {},
    map: null,
    mapLayer: null,
    globalMapLayer: null,
    globalMapShipments: [],
    globalMapTotal: 0,
    globalMapTruncated: false,
    notificationsUnread: 0,
    transportRefreshTimer: null,
  };

  const icons = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    users: '<path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7" r="3.5"/><path d="M17 11a3.5 3.5 0 1 0-1-6.85M21 20v-1.5a4 4 0 0 0-3-3.87"/>',
    carriers: '<path d="M3 7h18l-2 12H5L3 7Z"/><path d="M7 7l2-4h6l2 4M8 12h8M9 16h6"/>',
    locations: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    shipments: '<path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10M7 5l9 4"/>',
    audit: '<path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/>',
    tracking: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    exceptions: '<path d="M12 3 2.8 19h18.4L12 3Z"/><path d="M12 9v4M12 16.5v.1"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    logout: '<path d="M10 17l5-5-5-5M15 12H3M21 4v16"/>',
    box: '<path d="m12 3 9 4.5v9L12 21l-9-4.5v-9L12 3Z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    edit: '<path d="m4 16-.8 4.8L8 20l11-11-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    shield: '<path d="M12 3 20 6v5c0 5-3.4 8.1-8 10-4.6-1.9-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9a7 7 0 0 1 12-2L20 12M4 12l2.5 5a7 7 0 0 0 12-2"/>',
    archive: '<path d="M4 4h16v4H4zM6 8v12h12V8M10 12h4"/>',
  };
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.info}</svg>`;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const initial = (name = '') => name.trim().split(/\s+/).slice(0, 2).map(x => x[0] || '').join('').toUpperCase() || 'CT';
  const roleName = (role) => ({admin:'Administrator', operator:'Operations specialist', customer:'Customer'}[role] || role || 'User');
  const human = (value = '') => String(value).toLowerCase().replaceAll('_',' ').replace(/\b\w/g, x => x.toUpperCase());
  const dateFmt = (value, options = {}) => {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat('en-GB', {day:'2-digit', month:'short', year:options.year ? 'numeric' : undefined, hour:options.time === false ? undefined : '2-digit', minute:options.time === false ? undefined : '2-digit', hour12:false, timeZone:'UTC'}).format(date) + (options.zone === false ? '' : ' UTC');
  };
  const inputDate = (value) => {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    return d.toISOString().slice(0,16); // inputs are labeled UTC throughout CargoTrace
  };
  const isoDate = (value) => value ? new Date(value).toISOString() : null;
  const localIso = (value) => value ? new Date(`${value}:00Z`).toISOString() : null; // datetime-local is interpreted as UTC, not browser-local time

  const fmtNumber = (value) => Number(value || 0).toLocaleString('en-US');
  const etaAssessment = (shipment) => {
    const expected = shipment?.expected_arrival_at ? new Date(shipment.expected_arrival_at).getTime() : 0;
    const current = shipment?.current_eta ? new Date(shipment.current_eta).getTime() : expected;
    const sec = Math.max(0, (current - expected) / 1000);
    let severity = 'ON_TIME';
    if (sec > 0 && sec <= 6 * 3600) severity = 'LOW';
    else if (sec > 6 * 3600 && sec <= 24 * 3600) severity = 'MEDIUM';
    else if (sec > 24 * 3600) severity = 'HIGH';
    return {severity, seconds:sec, hours:sec/3600, delayed:sec > 0 && shipment?.status !== 'DELIVERED'};
  };
  const statusBadge = (status) => `<span class="status-badge status-${String(status || 'created').toLowerCase()}">${esc(status || 'UNKNOWN')}</span>`;
  const severityBadge = (severity) => `<span class="severity-badge severity-${String(severity || 'on_time').toLowerCase()}">${esc(severity || 'ON_TIME')}</span>`;
  const exceptionState = (status) => `<span class="state-badge state-${String(status || 'open').toLowerCase()}">${esc(status || 'OPEN')}</span>`;
  const roleBadge = (role) => `<span class="role-badge role-${String(role || 'customer').toLowerCase()}">${esc(role || 'customer')}</span>`;
  const locationName = (location) => location ? `${location.name || location.city || 'Location'}${location.country ? ', ' + location.country : ''}` : '—';
  const routeName = (shipment) => `${shipment?.origin?.city || shipment?.origin?.name || 'Origin'} → ${shipment?.destination?.city || shipment?.destination?.name || 'Destination'}`;
  const carrierName = (shipment) => shipment?.carrier?.name || shipment?.carrier_name || '—';
  const customerName = (shipment) => shipment?.customerRecord?.company_name || shipment?.customerRecord?.name || shipment?.customer?.name || shipment?.customer_name || '—';
  const showToast = (message, type = 'success') => {
    const host = document.getElementById('toast-region');
    if (!host) return;
    const el = document.createElement('div'); el.className = `toast ${type}`; el.textContent = message;
    host.appendChild(el); setTimeout(() => el.remove(), 4200);
  };
  const setLoading = (target, message = 'Loading data…') => { const node = typeof target === 'string' ? document.querySelector(target) : target; if (node) node.innerHTML = `<div class="loading-state"><span class="spinner"></span>${esc(message)}</div>`; };

  class ApiError extends Error {
    constructor(message, status, payload) { super(message); this.status = status; this.payload = payload; }
  }
  async function api(path, options = {}) {
    const headers = {Accept:'application/json', ...(options.headers || {})};
    if (state.token) headers.Authorization = `Bearer ${state.token}`;
    let body = options.body;
    if (body !== undefined && body !== null && !(body instanceof FormData)) {
      headers['Content-Type'] = 'application/json'; body = JSON.stringify(body);
    }
    let response;
    try { response = await fetch(`${API}${path}`, {method:options.method || 'GET', headers, body, credentials:'same-origin'}); }
    catch (err) { throw new ApiError('Tidak dapat terhubung ke server. Pastikan php artisan serve masih berjalan.', 0, null); }
    let payload = null;
    const text = await response.text();
    try { payload = text ? JSON.parse(text) : {}; } catch { payload = {message:text || 'Unexpected server response.'}; }
    if (response.status === 401 && state.token && !options.allowUnauthenticated) {
      clearSession(false); showLogin('Sesi berakhir. Silakan masuk kembali.'); throw new ApiError('Sesi berakhir.', 401, payload);
    }
    if (!response.ok) {
      const errors = payload?.errors ? Object.values(payload.errors).flat().join(' ') : '';
      throw new ApiError(errors || payload?.message || `Request gagal (${response.status}).`, response.status, payload);
    }
    return payload;
  }
  const queryString = (params) => {
    const qs = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => { if (value !== '' && value !== null && value !== undefined) qs.set(key, value); });
    return qs.toString() ? `?${qs.toString()}` : '';
  };
  // Laravel's default JSON paginator exposes pagination fields at the top level (not under meta).
  const paginator = (response) => {
    const items = Array.isArray(response?.data) ? response.data : [];
    const source = response?.meta || response || {};
    return {
      items,
      meta: {
        current_page: Number(source.current_page || 1),
        last_page: Number(source.last_page || 1),
        total: Number(source.total ?? items.length),
        per_page: Number(source.per_page || items.length || 20),
      },
    };
  };

  const roleNavigation = (user) => {
    const role = user?.role;
    if (role === 'admin') return [
      {section:'Workspace'},
      {id:'dashboard',label:'Dashboard',icon:'dashboard'},
      {id:'users',label:'Users',icon:'users'},
      {id:'carriers',label:'Carriers',icon:'carriers'},
      {id:'locations',label:'Locations',icon:'locations'},
      {id:'shipments',label:'All Shipments',icon:'shipments'},
      {id:'audit',label:'Audit Logs',icon:'audit'},
      {id:'transport',label:'Transport & Tracking',icon:'map'},
    ];
    if (role === 'operator') return [
      {section:'Workspace'},
      {id:'dashboard',label:'Dashboard',icon:'dashboard'},
      {id:'shipments',label:'Shipments',icon:'shipments'},
      {id:'create',label:'Create Shipment',icon:'plus'},
      {id:'tracking',label:'Tracking',icon:'tracking'},
      {id:'exceptions',label:'Exceptions',icon:'exceptions'},
      {id:'bookings',label:'Booking Requests',icon:'file'},
      {id:'transport',label:'Transport & Tracking',icon:'map'},
      {id:'notifications',label:'Notifications',icon:'bell',count:state.notificationsUnread},
    ];
    return [
      {section:'Workspace'},
      {id:'dashboard',label:'Dashboard',icon:'dashboard'},
      {id:'shipments',label:'My Shipments',icon:'shipments'},
      {id:'request-booking',label:'Request Shipment',icon:'plus'},
      {id:'transport',label:'Transport Journey',icon:'map'},
      {id:'notifications',label:'Notifications',icon:'bell',count:state.notificationsUnread},
      {id:'profile',label:'Profile',icon:'profile'},
    ];
  };
  const titleFor = (page) => ({dashboard:'Dashboard',users:'Users',carriers:'Carriers',locations:'Locations',shipments:state.user?.role === 'customer' ? 'My Shipments' : 'Shipments',audit:'Audit Logs',create:'Create Shipment',tracking:'Tracking',exceptions:'Exceptions',bookings:state.user?.role==='customer'?'My Shipments':'Booking Requests','request-booking':state.selectedBooking?'Revise Request':'Request Shipment',notifications:'Notifications',profile:'Profile',transport:'Transport & Tracking',detail:state.selectedShipment?.shipment_number || 'Shipment detail'}[page] || 'CargoTrace');
  const buildShell = () => {
    const user = state.user;
    const role = user.role;
    const nav = roleNavigation(user);
    const navHtml = nav.map(item => item.section
      ? `<div class="workspace-label">${esc(item.section)}</div><div class="role-chip">${esc(role.toUpperCase())}</div><div class="tenant-label">${role === 'customer' ? esc(user.name) : 'Global operations'}</div>`
      : `<button class="nav-link ${state.page === item.id || (state.page === 'detail' && item.id === 'shipments') || (state.page === 'create' && item.id === 'create') ? 'active' : ''}" data-nav="${item.id}"><span class="nav-icon">${icon(item.icon)}</span><span>${esc(item.label)}</span>${item.count > 0 ? `<span class="nav-count">${item.count}</span>` : ''}</button>`
    ).join('');
    ROOT.innerHTML = `
      <div class="app-shell role-${role}">
        <div class="mobile-scrim" id="mobile-scrim"></div>
        <aside class="sidebar" id="sidebar">
          <div class="brand"><div class="brand-icon">C</div><div><div class="brand-name">CargoTrace</div><span class="brand-sub">GLOBAL SHIPMENT VISIBILITY</span></div></div>
          ${navHtml}
          <div class="sidebar-bottom"><a href="javascript:void(0)" data-action="help">${icon('info')} Help &amp; documentation</a><div class="system-state"><span class="status-dot"></span>All systems operational</div></div>
        </aside>
        <main class="main-area">
          <header class="topbar">
            <div style="display:flex;align-items:center;gap:13px"><button class="icon-button mobile-toggle" data-action="toggle-menu" aria-label="Open navigation">${icon('menu')}</button><div class="breadcrumbs"><span>${role === 'admin' ? 'Administration' : role === 'operator' ? 'Operations' : user.name}</span>${icon('chevron')}<strong id="breadcrumb-current">${esc(titleFor(state.page))}</strong></div></div>
            <div class="top-actions"><span class="utc-label">All times UTC</span>${['customer','operator'].includes(role) ? `<button class="icon-button" data-nav="notifications" title="Notifications">${icon('bell')}${state.notificationsUnread ? '<span class="notify-dot"></span>' : ''}</button>` : ''}<button class="user-menu" data-action="user-menu"><span class="avatar">${esc(initial(user.name))}</span><div><strong>${esc(user.name)}</strong><small>${esc(roleName(role))}</small></div></button><button class="icon-button" data-action="logout" title="Sign out">${icon('logout')}</button></div>
          </header>
          <div id="page-content" class="page-wrap"></div>
          <footer class="footerbar"><span>All systems operational · CargoTrace workspace</span><span>CargoTrace / ${esc(roleName(role))}</span></footer>
        </main>
      </div>
      <div id="modal-root"></div>`;
    ROOT.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.nav)));
    ROOT.querySelector('[data-action="toggle-menu"]')?.addEventListener('click', toggleMenu);
    ROOT.querySelector('#mobile-scrim')?.addEventListener('click', closeMenu);
    ROOT.querySelector('[data-action="logout"]')?.addEventListener('click', logout);
    ROOT.querySelector('[data-action="help"]')?.addEventListener('click', () => showToast('Bantuan: gunakan menu sesuai role. Hubungi administrator untuk akses akun.', 'success'));
    ROOT.querySelector('[data-action="user-menu"]')?.addEventListener('click', () => { if (state.user.role === 'customer') navigate('profile'); else showToast(`${state.user.name} · ${roleName(state.user.role)}`); });
  };
  function toggleMenu(){document.getElementById('sidebar')?.classList.toggle('open');document.getElementById('mobile-scrim')?.classList.toggle('visible');}
  function closeMenu(){document.getElementById('sidebar')?.classList.remove('open');document.getElementById('mobile-scrim')?.classList.remove('visible');}

  function brandMarkup(light = false) {
    return `<div class="brand ${light ? 'brand-light' : ''}"><div class="brand-icon">C</div><div><div class="brand-name">CargoTrace</div><span class="brand-sub">GLOBAL SHIPMENT VISIBILITY</span></div></div>`;
  }
  function showLanding() {
    state.user = null; state.page = 'welcome';
    const ic = (n) => `<span class="lp-ic">${icon(n)}</span>`;
    ROOT.innerHTML = `
      <div class="lp">
        <header class="lp-navwrap"><nav class="lp-nav" aria-label="Main navigation">
          <a class="lp-brand" href="#lp-top" data-scroll="lp-top"><span class="lp-logo">C</span><span>CargoTrace</span></a>
          <div class="lp-links"><a href="#lp-tentang" data-scroll="lp-tentang">About</a><a href="#lp-fitur" data-scroll="lp-fitur">Features</a><a href="#lp-cara" data-scroll="lp-cara">How it works</a><a href="#lp-faq" data-scroll="lp-faq">FAQ</a></div>
          <div class="lp-auth"><button class="lp-btn lp-ghost" type="button" data-action="landing-login">Sign in</button><button class="lp-btn lp-light" type="button" data-action="landing-register">Register</button></div>
        </nav></header>

        <main id="lp-top">
          <section class="lp-hero">
            <div class="lp-wrap">
              <p class="lp-badge"><i></i>Cargo shipment tracking</p>
              <h1>Track your shipment from origin to destination.</h1>
              <p class="lp-sub">CargoTrace records every checkpoint along the journey and keeps the estimated arrival up to date. Every status lives in one place, so you no longer need to chase updates.</p>
              <div class="lp-cta"><button class="lp-btn lp-primary lp-big" type="button" data-action="landing-register">Create an account</button><button class="lp-btn lp-outline lp-big" type="button" data-action="landing-login">Sign in</button></div>
              <ul class="lp-facts"><li>${ic('check')}Recorded checkpoints</li><li>${ic('clock')}Times in UTC</li><li>${ic('map')}Map of all shipments</li></ul>
              <div class="lp-stage">
                <div class="lp-stagebar"><strong>Example shipment journey</strong><span>Illustration, not live GPS</span></div>
                <svg viewBox="0 0 900 440" role="img" aria-label="Illustrated shipment route with ship, plane and detected package">
                  <defs><linearGradient id="lpRoute" x1="0" x2="1"><stop offset="0" stop-color="#8EC5FF"/><stop offset="1" stop-color="#4C93FF"/></linearGradient></defs>
                  <g fill="#1F4474" opacity=".6"><path d="M60 300c40-50 110-60 150-30s40 80-10 110-130 10-140-80z"/><path d="M330 110c50-40 130-30 160 10s-10 90-70 90-120-60-90-100z"/><path d="M600 250c60-50 160-30 190 20s-30 110-100 100-130-70-90-120z"/></g>
                  <path id="lpR1" class="lp-route" d="M110 320 C 230 120, 420 100, 520 200 S 720 320, 790 120" fill="none" stroke="url(#lpRoute)" stroke-width="3.5" stroke-dasharray="8 10" stroke-linecap="round"/>
                  <path id="lpR2" class="lp-route" d="M110 320 C 260 390, 460 400, 600 320" fill="none" stroke="#6FAEFF" stroke-width="2.5" stroke-dasharray="4 9" opacity=".6"/>
                  <g class="lp-node"><circle cx="110" cy="320" r="18" class="h"/><circle cx="110" cy="320" r="7"/><text x="110" y="358">Origin</text></g>
                  <g class="lp-node"><circle cx="355" cy="143" r="18" class="h"/><circle cx="355" cy="143" r="7"/><text x="355" y="115">Checkpoint</text></g>
                  <g class="lp-node"><circle cx="610" cy="252" r="18" class="h"/><circle cx="610" cy="252" r="7"/><text x="610" y="290">Checkpoint</text></g>
                  <g class="lp-node"><circle cx="790" cy="120" r="18" class="h"/><circle cx="790" cy="120" r="7"/><text x="790" y="90">Destination</text></g>
                  <g transform="translate(458 158)"><path d="M0 12V0h12M56 0h12v12M68 44v12H56M12 56H0V44" fill="none" stroke="#8EC5FF" stroke-width="2.4" stroke-linecap="round"/><rect x="18" y="14" width="32" height="28" rx="3" fill="#4C93FF"/><path d="M18 24h32M34 14v10" stroke="#142D4E" stroke-width="2"/><rect x="-10" y="-30" width="112" height="22" rx="11" fill="#0F2342" stroke="#4C93FF" stroke-opacity=".7"/><text x="46" y="-15" text-anchor="middle" class="lp-chiptxt">Package detected</text></g>
                  <g><g transform="translate(-14 -10)"><path d="M0 12h28l-5 10H5z" fill="#fff"/><rect x="6" y="3" width="12" height="9" fill="#8EC5FF"/><rect x="9" y="-3" width="4" height="6" fill="#fff"/></g><animateMotion dur="14s" repeatCount="indefinite"><mpath href="#lpR2"/></animateMotion></g>
                  <g><path d="M-14 0l28-5-9 5 9 5z M-4 -2l-6-12 4 0 8 10z M-4 2l-6 12 4 0 8-10z" fill="#fff"/><animateMotion dur="11s" repeatCount="indefinite" rotate="auto"><mpath href="#lpR1"/></animateMotion></g>
                </svg>
              </div>
            </div>
          </section>

          <section id="lp-tentang" class="lp-sec">
            <div class="lp-wrap lp-two">
              <div><p class="lp-kicker">About CargoTrace</p><h2>One place to know where your shipment is.</h2></div>
              <div class="lp-prose"><p>CargoTrace is a shipment tracking website for customers and logistics teams. Each time a shipment passes a point, the operations team records it as a checkpoint with its time.</p><p>You can view the journey history, the estimated time of arrival (ETA) and the latest status at any time, without contacting anyone.</p></div>
            </div>
          </section>

          <section id="lp-fitur" class="lp-sec lp-alt">
            <div class="lp-wrap">
              <p class="lp-kicker">Features</p><h2>What you can do with CargoTrace</h2>
              <div class="lp-grid">
                <article class="lp-card">${ic('shipments')}<h3>See all shipments</h3><p>Your shipments in one list, with status and route.</p></article>
                <article class="lp-card">${ic('locations')}<h3>Follow checkpoints</h3><p>Every point passed is recorded in order, with its time.</p></article>
                <article class="lp-card">${ic('clock')}<h3>Check the ETA</h3><p>The ETA updates when plans change, and delays are flagged.</p></article>
                <article class="lp-card">${ic('map')}<h3>View on the map</h3><p>Follow the routes of many shipments on a single map.</p></article>
                <article class="lp-card">${ic('plus')}<h3>Request a shipment</h3><p>Submit a new shipment request right from your account.</p></article>
                <article class="lp-card">${ic('bell')}<h3>Get notifications</h3><p>Be told when something important changes on a shipment.</p></article>
              </div>
            </div>
          </section>

          <section id="lp-status" class="lp-sec">
            <div class="lp-wrap">
              <p class="lp-kicker">Shipment status</p><h2>A shipment journey in five stages</h2>
              <p class="lp-lead">Every shipment goes through these stages. The status always shows the stage currently in progress.</p>
              <ol class="lp-flow">
                <li><b>Created</b><span>The operations team records the shipment.</span></li>
                <li><b>Booked</b><span>The shipment is scheduled with a carrier.</span></li>
                <li><b>Picked up</b><span>The cargo is collected from the origin.</span></li>
                <li><b>In transit</b><span>Checkpoints are recorded along the route.</span></li>
                <li><b>Delivered</b><span>The cargo reaches its destination.</span></li>
              </ol>
            </div>
          </section>

          <section id="lp-moda" class="lp-sec lp-alt">
            <div class="lp-wrap">
              <p class="lp-kicker">Transport modes</p><h2>Sea, air or road</h2>
              <p class="lp-lead">Whichever mode is used, the journey history stays in a single timeline.</p>
              <div class="lp-modes">
                <div><svg viewBox="0 0 120 70"><path d="M8 40h104l-14 20H22z" fill="#E6EEFB"/><rect x="26" y="22" width="44" height="18" fill="#3D82F0"/><rect x="30" y="8" width="8" height="14" fill="#E6EEFB"/><rect x="74" y="28" width="22" height="12" fill="#8EB4EE"/></svg><h3>Ship</h3><p>Port to port for large loads.</p></div>
                <div><svg viewBox="0 0 120 70"><path d="M8 38l100-14-26 14 26 14z M52 34l-22-26h10l28 24z M52 42l-22 26h10l28-24z" fill="#E6EEFB"/></svg><h3>Plane</h3><p>Air cargo for urgent shipments.</p></div>
                <div><svg viewBox="0 0 120 70"><rect x="6" y="14" width="64" height="36" rx="3" fill="#3D82F0"/><path d="M74 24h24l14 14v12H74z" fill="#E6EEFB"/><circle cx="28" cy="54" r="8" fill="#142D4E" stroke="#E6EEFB" stroke-width="3"/><circle cx="92" cy="54" r="8" fill="#142D4E" stroke="#E6EEFB" stroke-width="3"/></svg><h3>Truck</h3><p>Pickup and delivery to the final destination.</p></div>
              </div>
            </div>
          </section>

          <section id="lp-cara" class="lp-sec">
            <div class="lp-wrap">
              <p class="lp-kicker">How it works</p><h2>Get started in three steps</h2>
              <ol class="lp-steps">
                <li><span>1</span><h3>Create an account</h3><p>Sign up as a customer with your name and email. It only takes a moment.</p></li>
                <li><span>2</span><h3>Shipment is linked</h3><p>The operations team links the shipment to your account, then it appears on your dashboard.</p></li>
                <li><span>3</span><h3>Pantau sampai tiba</h3><p>Follow checkpoints, the ETA and notifications until the cargo arrives.</p></li>
              </ol>
            </div>
          </section>

          <section id="lp-faq" class="lp-sec lp-alt">
            <div class="lp-wrap lp-narrow">
              <p class="lp-kicker">FAQ</p><h2>Frequently asked questions</h2>
              <div class="lp-faq">
                <details><summary>Does the shipment position show live, like GPS?</summary><p>No. The position comes from checkpoints recorded by the operations team. The route in the illustration on this page is only an example.</p></details>
                <details><summary>Why is my shipment not showing after I register?</summary><p>A shipment appears once the operations team links it to your account. Contact the team handling your shipment if it is still missing.</p></details>
                <details><summary>Who can create an account?</summary><p>Registration is open to customers. Accounts for the operations team and administrators are created by an administrator.</p></details>
                <details><summary>Which time zone does CargoTrace use?</summary><p>All times are shown in UTC so they stay consistent across time zones.</p></details>
              </div>
            </div>
          </section>

          <section class="lp-final"><div class="lp-wrap"><h2>Ready to track your shipment?</h2><p>Register or sign in to see the latest shipment status.</p><div class="lp-cta"><button class="lp-btn lp-light lp-big" type="button" data-action="landing-register">Register now</button><button class="lp-btn lp-outline lp-big" type="button" data-action="landing-login">Sign in</button></div></div></section>
        </main>
        <footer class="lp-foot"><div class="lp-wrap"><span>© ${new Date().getUTCFullYear()} CargoTrace · All times in UTC</span><span>Global shipment visibility</span></div></footer>
      </div>`;
    ROOT.querySelectorAll('[data-action="landing-login"]').forEach(button => button.addEventListener('click', () => showLogin()));
    ROOT.querySelectorAll('[data-action="landing-register"]').forEach(button => button.addEventListener('click', () => showRegister()));
    ROOT.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.scroll)?.scrollIntoView({behavior:'smooth'}); }));
  }
  function showLogin(message = '') {
    state.user = null; state.page = 'login';
    ROOT.innerHTML = `
      <div class="auth-page">
        <header class="auth-header">${brandMarkup()}<button class="auth-back" type="button" data-action="back-welcome">${icon('back')} Back to welcome</button></header>
        <main class="auth-main">
          <section class="login-card">
            <div class="auth-mark">C</div>
            <div class="auth-heading"><h1>Welcome back</h1><p>Sign in to access your CargoTrace workspace.</p></div>
            ${message ? `<div class="error-banner">${esc(message)}</div>` : ''}
            <form id="login-form">
              <div class="form-field"><label for="login-email">Email address</label><input id="login-email" type="email" autocomplete="username" required placeholder="you@company.com"></div>
              <div class="form-field"><label for="login-password">Password</label><div class="password-wrap"><input id="login-password" type="password" autocomplete="current-password" required placeholder="Enter your password"><button class="password-toggle" type="button" data-action="toggle-password">Show</button></div></div>
              <button class="btn" id="login-submit" type="submit">Sign in to CargoTrace ${icon('arrow')}</button>
            </form>
            <div class="login-security-note"><span class="security-icon">${icon('info')}</span><span>Use the email and password assigned to your CargoTrace account. Your workspace and access permissions are determined by your account role.</span></div>
            <div class="auth-switch">Belum punya akun? <button type="button" data-action="show-register">Daftar sebagai Customer</button></div>
          </section>
          <div class="auth-caption">Akun Administrator dan Operator dibuat oleh administrator. Registrasi mandiri hanya untuk Customer.</div>
        </main>
        <footer class="auth-footer">© ${new Date().getUTCFullYear()} CargoTrace · All times UTC</footer>
      </div>`;
    document.getElementById('login-form')?.addEventListener('submit', doLogin);
    ROOT.querySelector('[data-action="back-welcome"]')?.addEventListener('click', showLanding);
    ROOT.querySelector('[data-action="show-register"]')?.addEventListener('click', () => showRegister());
    ROOT.querySelector('[data-action="toggle-password"]')?.addEventListener('click', () => { const input=document.getElementById('login-password'); const btn=ROOT.querySelector('[data-action="toggle-password"]'); input.type=input.type==='password'?'text':'password'; btn.textContent=input.type==='password'?'Show':'Hide'; });
  }
  function showRegister(message = '', previous = {}) {
    state.user = null; state.page = 'register';
    ROOT.innerHTML = `
      <div class="auth-page">
        <header class="auth-header">${brandMarkup()}<button class="auth-back" type="button" data-action="back-welcome">${icon('back')} Kembali</button></header>
        <main class="auth-main">
          <section class="login-card">
            <div class="auth-mark">C</div>
            <div class="auth-heading"><h1>Buat akun Customer</h1><p>Daftar untuk melihat shipment CargoTrace yang ditautkan ke akunmu.</p></div>
            ${message ? `<div class="error-banner" role="alert">${esc(message)}</div>` : ''}
            <form id="register-form">
              <div class="form-field"><label for="register-name">Nama lengkap</label><input id="register-name" name="name" type="text" autocomplete="name" maxlength="255" required placeholder="Nama lengkap" value="${esc(previous.name || '')}"></div>
              <div class="form-field"><label for="register-email">Email address</label><input id="register-email" name="email" type="email" autocomplete="email" maxlength="255" required placeholder="you@company.com" value="${esc(previous.email || '')}"></div>
              <div class="form-field"><label for="register-password">Password</label><input id="register-password" name="password" type="password" autocomplete="new-password" minlength="8" required placeholder="Minimal 8 karakter"></div>
              <div class="form-field"><label for="register-password-confirmation">Konfirmasi password</label><input id="register-password-confirmation" name="password_confirmation" type="password" autocomplete="new-password" minlength="8" required placeholder="Ulangi password"></div>
              <button class="btn" id="register-submit" type="submit">Buat akun Customer ${icon('arrow')}</button>
            </form>
            <div class="register-policy-note"><span class="security-icon">${icon('shield')}</span><span>Registrasi publik hanya membuat role CUSTOMER. Akun Admin dan Operator hanya dibuat oleh administrator. Shipment akan muncul setelah tim operasional menautkannya ke akunmu.</span></div>
            <div class="auth-switch">Sudah punya akun? <button type="button" data-action="back-login">Masuk di sini</button></div>
          </section>
          <div class="auth-caption">CargoTrace · Customer access</div>
        </main>
        <footer class="auth-footer">© ${new Date().getUTCFullYear()} CargoTrace · All times UTC</footer>
      </div>`;
    document.getElementById('register-form')?.addEventListener('submit', doRegister);
    ROOT.querySelector('[data-action="back-welcome"]')?.addEventListener('click', showLanding);
    ROOT.querySelector('[data-action="back-login"]')?.addEventListener('click', () => showLogin());
  }
  async function doRegister(event) {
    event.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmation = document.getElementById('register-password-confirmation').value;
    if (password !== confirmation) {
      showRegister('Konfirmasi password tidak sama.', {name, email});
      return;
    }
    const btn = document.getElementById('register-submit');
    btn.disabled = true;
    btn.textContent = 'Membuat akun…';
    try {
      const result = await api('/register', {
        method: 'POST',
        body: {name, email, password, password_confirmation: confirmation},
        allowUnauthenticated: true,
      });
      state.token = result.token;
      state.user = result.user;
      sessionStorage.setItem(TOKEN_KEY, state.token);
      sessionStorage.setItem(USER_KEY, JSON.stringify(state.user));
      await enterWorkspace();
      if (state.user?.role === 'customer') {
        showToast('Akun Customer berhasil dibuat. Shipment akan tampil setelah ditautkan oleh tim operasional.');
      }
    } catch (err) {
      showRegister(err.message, {name, email});
    }
  }
  async function doLogin(event) {
    event.preventDefault(); const btn=document.getElementById('login-submit'); btn.disabled=true; btn.textContent='Signing in…';
    try {
      const result = await api('/login',{method:'POST',body:{email:document.getElementById('login-email').value.trim(),password:document.getElementById('login-password').value},allowUnauthenticated:true});
      state.token=result.token; state.user=result.user; sessionStorage.setItem(TOKEN_KEY,state.token); sessionStorage.setItem(USER_KEY,JSON.stringify(state.user));
      await enterWorkspace();
    } catch(err) { showLogin(err.message); }
    finally { const current=document.getElementById('login-submit'); if(current){current.disabled=false;current.innerHTML=`Sign in to CargoTrace ${icon('arrow')}`;} }
  }
  function clearSession(revoke = false) { if(revoke){} state.token='';state.user=null;sessionStorage.removeItem(TOKEN_KEY);sessionStorage.removeItem(USER_KEY);state.notificationsUnread=0; }
  async function logout() { try { if(state.token) await api('/logout',{method:'POST'}); } catch {} clearSession();showLanding(); }
  async function enterWorkspace() {
    try {
      if (!state.user && state.token) { const me=await api('/me'); state.user=me.data; }
      if (!state.user || !['admin','operator','customer'].includes(state.user.role)) throw new Error('Role akun tidak dikenali.');
      const notif = ['customer','operator'].includes(state.user.role) ? await api('/notifications?unread=1&per_page=1').catch(()=>null) : null;
      state.notificationsUnread = Number(notif?.meta?.total ?? notif?.total ?? 0);
      state.page='dashboard'; buildShell(); await navigate('dashboard',false);
    } catch(err) { clearSession();showLogin(err.message); }
  }

  async function navigate(page, closeMobile = true) {
    if (!state.user) return showLogin();
    const allowed = roleNavigation(state.user).filter(x=>x.id).map(x=>x.id).concat(['detail']);
    if (page === 'create' && state.user.role !== 'operator') page='shipments';
    if (page === 'tracking' && state.user.role !== 'operator') page='shipments';
    if (page === 'exceptions' && state.user.role !== 'operator') page='dashboard';
    if (page === 'users' && state.user.role !== 'admin') page='dashboard';
    if (page === 'carriers' && state.user.role !== 'admin') page='dashboard';
    if (page === 'locations' && state.user.role !== 'admin') page='dashboard';
    if (page === 'audit' && state.user.role !== 'admin') page='dashboard';
    if (page === 'notifications' && state.user.role === 'admin') page='dashboard';
    if (page === 'profile' && state.user.role !== 'customer') page='dashboard';
    if (page === 'bookings' && state.user.role === 'admin') page='dashboard';
    if (page === 'request-booking' && state.user.role !== 'customer') page='dashboard';
    if (!allowed.includes(page) && page !== 'create' && page !== 'tracking' && page !== 'exceptions' && page !== 'profile' && page !== 'notifications') page='dashboard';
    state.page=page; state.pageTitle=titleFor(page); state.currentPage=1;
    document.getElementById('breadcrumb-current').textContent=state.pageTitle;
    ROOT.querySelectorAll('.nav-link').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === page || (page==='detail' && btn.dataset.nav==='shipments')));
    if(closeMobile)closeMenu();
    await renderPage();
  }
  async function renderPage() {
    if(state.transportRefreshTimer){clearTimeout(state.transportRefreshTimer);state.transportRefreshTimer=null;}
    const host=document.getElementById('page-content'); if(!host)return;
    if (state.map) { try { state.map.remove(); } catch (_) {} }
    state.map=null;
    state.globalMapLayer=null;
    setLoading(host,'Loading your workspace…');
    try {
      switch(state.page) {
        case 'dashboard': await renderDashboard(host); break;
        case 'shipments': await renderShipments(host); break;
        case 'create': await renderShipmentForm(host); break;
        case 'detail': await renderShipmentDetail(host); break;
        case 'users': await renderUsers(host); break;
        case 'carriers': await renderCarriers(host); break;
        case 'locations': await renderLocations(host); break;
        case 'audit': await renderAudit(host); break;
        case 'tracking': await renderTracking(host); break;
        case 'exceptions': await renderExceptions(host); break;
        case 'bookings': if(state.user.role==='customer') await renderCustomerWorkspace(host,'requests'); else await renderBookings(host); break;
        case 'transport': await renderTransport(host); break;
        case 'request-booking': await renderRequestBooking(host); break;
        case 'notifications': await renderNotifications(host); break;
        case 'profile': renderProfile(host); break;
        default: await renderDashboard(host);
      }
    } catch(err) {
      if(err.status===401)return;
      host.innerHTML=`<div class="error-banner">${esc(err.message)} <button class="btn-link" data-action="retry-page">Try again</button></div>`;
      host.querySelector('[data-action="retry-page"]')?.addEventListener('click',renderPage);
    }
  }
  function heading(eyebrow,title,subtitle,action='') { return `<div class="page-heading"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div><div class="heading-actions">${action}</div></div>`; }
  const actionBtn = (label, action, iconName='plus', secondary=false) => `<button class="btn ${secondary?'btn-secondary':''}" data-action="${action}">${icon(iconName)}${esc(label)}</button>`;
  const tableEmpty = (text='No records found.') => `<tr><td colspan="9"><div class="empty-state"><div class="empty-icon">${icon('box')}</div><strong>${esc(text)}</strong><p>Try another search or clear the active filters.</p></div></td></tr>`;
  function statCard(label,value,note,iconName='box') { return `<div class="stat-card"><div class="stat-label"><span>${esc(label)}</span><span class="stat-icon">${icon(iconName)}</span></div><div class="stat-value">${esc(value)}</div><div class="stat-note">${esc(note)}</div><div class="stat-accent"></div></div>`; }
  function paginatorHtml(meta, action) {
    if(!meta || meta.last_page<=1) return `<div class="pagination"><span>Showing ${meta?.total || 0} records</span><span></span></div>`;
    return `<div class="pagination"><span>Showing ${(meta.current_page-1)*meta.per_page+1}–${Math.min(meta.current_page*meta.per_page,meta.total)} of ${meta.total} records</span><div class="pagination-actions"><button class="page-button" data-page="${meta.current_page-1}" data-action="${action}" ${meta.current_page<=1?'disabled':''}>‹</button><span class="page-button active">${meta.current_page}</span><button class="page-button" data-page="${meta.current_page+1}" data-action="${action}" ${meta.current_page>=meta.last_page?'disabled':''}>›</button></div></div>`;
  }

  function statusChartHtml(rows) {
    const total = rows.reduce((sum,row)=>sum+Number(row.total||0),0);
    const colors = ['#2563EB','#5892F2','#8AB0F1','#B8CDF1','#DCE7F6'];
    let cursor=0; const gradient = total ? rows.map((row,i)=>{const start=cursor;cursor+=Number(row.total||0)/total*360;return `${colors[i%colors.length]} ${start}deg ${cursor}deg`;}).join(',') : '#E8EEF8 0deg 360deg';
    const legend = rows.map((row,i)=>`<div class="legend-item"><span class="legend-swatch" style="background:${colors[i%colors.length]}"></span><span>${esc(row.status)}</span><strong style="margin-left:auto;color:var(--navy)">${row.total}</strong></div>`).join('');
    return `<div class="status-chart"><div class="donut" style="background:conic-gradient(${gradient || '#E8EEF8 0deg 360deg'})"><div class="donut-center"><strong>${total}</strong><span>shipments</span></div></div><div class="legend-list">${legend || '<div class="muted small">No status data yet.</div>'}</div></div>`;
  }
  function carrierChartHtml(rows) {
    const max=Math.max(1,...rows.map(x=>Number(x.total||0)));
    return `<div class="chart-list">${rows.slice(0,6).map(row=>`<div class="chart-row"><span>${esc(row.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${Number(row.total||0)/max*100}%"></div></div><span class="bar-value">${row.total}</span></div>`).join('') || '<div class="muted small">No carrier activity yet.</div>'}</div>`;
  }
  function exceptionListHtml(items, readOnly=false) {
    if(!items?.length) return `<div class="empty-state"><div class="empty-icon">${icon('check')}</div><strong>No open exceptions</strong><p>There are no unresolved disruptions in this view.</p></div>`;
    return items.map(item=>{
      const shipment=item.shipment || {};
      const title=item.title || human(item.exception_type || 'Exception');
      return `<div class="exception-card"><div class="exception-card-head"><div><div class="strong" style="font-size:10px">${esc(shipment.shipment_number || item.shipment_number || 'Shipment')}</div><div class="cell-secondary">${esc(title)}</div></div><div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">${severityBadge(item.severity)}${exceptionState(item.status)}</div></div><p>${esc(item.description || 'No description provided.')}</p>${!readOnly && state.user.role==='operator' ? `<div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn-link" data-action="manage-exception" data-id="${item.id}">Manage exception →</button></div>` : ''}</div>`;
    }).join('');
  }
  function shipmentTable(items, options={}) {
    const customerView=state.user.role==='customer';
    const rows=(items||[]).map(s=>{
      const eta=etaAssessment(s); const etaTime=s.status==='DELIVERED'?s.delivered_at:(s.current_eta||s.expected_arrival_at);
      return `<tr>
        <td><button class="btn-link cell-primary" data-action="view-shipment" data-id="${s.id}">${esc(s.shipment_number)}</button><div class="cell-secondary">${esc(carrierName(s))}</div></td>
        ${customerView?'':`<td><span class="strong">${esc(customerName(s))}</span><div class="cell-secondary">${esc(s.customer_reference || 'No customer reference')}</div></td>`}
        <td>${esc(routeName(s))}<div class="cell-secondary">${esc(s.origin?.country || '')}${s.origin?.country && s.destination?.country?' → ':''}${esc(s.destination?.country || '')}</div></td>
        <td>${statusBadge(s.status)}</td>
        <td class="cell-nowrap">${dateFmt(etaTime,{time:true,zone:false})}<div class="cell-secondary">UTC</div></td>
        <td>${s.status==='DELIVERED'?'<span class="severity-badge severity-on_time">On time</span>':(eta.delayed?`<span class="severity-badge severity-${eta.severity.toLowerCase()}">Delayed +${Math.round(eta.hours*10)/10}h</span>`:'<span class="severity-badge severity-on_time">On time</span>')}</td>
        <td><button class="btn-link" data-action="view-shipment" data-id="${s.id}">View ${icon('chevron')}</button></td>
      </tr>`;
    }).join('');
    const headers=`<th>Shipment / carrier</th>${customerView?'':'<th>Customer / reference</th>'}<th>${customerView?'Route':'Customer / route'}</th><th>Status</th><th>ETA / delivered · UTC</th><th>Delay</th><th></th>`;
    return `<div class="table-wrap"><table class="data-table"><thead><tr>${headers}</tr></thead><tbody>${rows || tableEmpty('No shipments match your filters.')}</tbody></table></div>`;
  }
  function globalMapPanelHtml(customer) {
    const title = customer ? 'Your shipment map' : 'Global shipment map';
    const subtitle = customer
      ? 'See the recorded origin, latest checkpoint and destination for your shipments.'
      : 'Monitor routes across carriers and customers in one global view.';
    return `<section class="panel global-map-panel section-spacer">
      <div class="panel-head global-map-head">
        <div><h3 class="panel-title">${title}</h3><p class="panel-subtitle">${subtitle}</p></div>
        <div class="global-map-head-actions"><span class="global-map-count" id="global-map-count">Loading shipments…</span><button type="button" class="btn btn-secondary btn-sm" id="global-map-fit">${icon('map')} Fit all</button></div>
      </div>
      <div class="global-map-controls">
        <div class="searchbox global-map-search">${icon('search')}<input id="global-map-search" class="control" type="search" placeholder="Search shipment, customer or route" autocomplete="off"></div>
        <select id="global-map-status" class="control" aria-label="Filter by shipment status"><option value="">All statuses</option>${STATUS_FLOW.map(status=>`<option value="${status}">${status}</option>`).join('')}</select>
        ${customer ? '' : '<select id="global-map-carrier" class="control" aria-label="Filter by carrier"><option value="">All carriers</option></select>'}
        <select id="global-map-delay" class="control" aria-label="Filter by delay"><option value="">All ETA conditions</option><option value="1">Delayed only</option><option value="0">On time / delivered</option></select>
        <button type="button" class="btn btn-quiet btn-sm" id="global-map-clear">Clear filters</button>
      </div>
      <div class="global-map-summary" id="global-map-summary">Loading saved shipment coordinates…</div>
      <div id="global-shipment-map" class="global-map-canvas" role="application" aria-label="Interactive shipment route map"></div>
      <div class="global-map-legend">
        <span><i class="global-map-legend-pin origin">O</i> Origin</span>
        <span><i class="global-map-legend-pin checkpoint">C</i> Last saved checkpoint</span>
        <span><i class="global-map-legend-pin destination">D</i> Destination</span>
        <span><i class="global-map-legend-line recorded"></i> Origin to checkpoint</span>
        <span><i class="global-map-legend-line planned"></i> Planned connection</span>
      </div>
      <div class="global-map-footnote">Positions come from saved location and tracking-event coordinates. Route lines are schematic connectors, not road, sea or air navigation and not live GPS.</div>
      <div class="global-map-tile-warning" id="global-map-tile-warning" hidden>Map tiles could not be loaded. Shipment information and saved coordinates remain available.</div>
    </section>`;
  }

  async function fetchAllMapShipments() {
    const first = await api('/shipments?per_page=100&page=1');
    const firstPage = paginator(first);
    const totalPages = Math.max(1, firstPage.meta.last_page || 1);
    const pagesToLoad = Math.min(totalPages, 20);
    const remaining = await Promise.all(Array.from({length: pagesToLoad - 1}, (_, index) =>
      api(`/shipments?per_page=100&page=${index + 2}`).then(response => paginator(response).items)
    ));
    return {items:firstPage.items.concat(...remaining), total:firstPage.meta.total, truncated:totalPages > pagesToLoad};
  }

  function validMapPair(lat, lng) {
    if (lat === null || lat === undefined || lat === '' || lng === null || lng === undefined || lng === '') return false;
    const a = Number(lat), b = Number(lng);
    return Number.isFinite(a) && Number.isFinite(b) && a >= -90 && a <= 90 && b >= -180 && b <= 180;
  }

  function mapLocationPoint(location, label) {
    if (!location || !validMapPair(location.latitude, location.longitude)) return null;
    return {lat:Number(location.latitude), lng:Number(location.longitude), name:location.city || location.name || label, country:location.country || ''};
  }

  function shipmentMapPoints(shipment) {
    const origin = mapLocationPoint(shipment.origin, 'Origin');
    const destination = mapLocationPoint(shipment.destination, 'Destination');
    const event = shipment.latest_tracking_event || shipment.latestTrackingEvent || null;
    const eventLocation = event?.location || null;
    const eventMeta = event?.metadata || {};
    const lat = event?.latitude ?? eventLocation?.latitude;
    const lng = event?.longitude ?? eventLocation?.longitude;
    const checkpoint = validMapPair(lat, lng) ? {
      lat:Number(lat), lng:Number(lng), name:eventMeta.location_name || eventLocation?.city || eventLocation?.name || 'Recorded checkpoint',
      country:eventMeta.location_country || eventLocation?.country || '', time:event?.event_time || null, description:event?.description || '',
    } : null;
    return {origin, checkpoint, destination};
  }

  function mapRouteColor(shipment) {
    const palette = ['#2563EB','#0E9B88','#D97706','#7C3AED','#D9465F','#0891B2','#4F46E5','#65A30D','#C2410C','#0F766E','#9333EA','#B45309'];
    const seed = String(shipment.shipment_number || shipment.id || '1').split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return palette[seed % palette.length];
  }

  function mapPointsEqual(a,b) {
    return !!a && !!b && Math.abs(a.lat-b.lat) < 0.00001 && Math.abs(a.lng-b.lng) < 0.00001;
  }

  function etaRemainingLabel(shipment) {
    if (shipment.status === 'DELIVERED') return `Delivered · ${dateFmt(shipment.delivered_at || shipment.current_eta || shipment.expected_arrival_at, {time:true, year:true})}`;
    const value = shipment.current_eta || shipment.expected_arrival_at;
    if (!value) return 'ETA not recorded';
    const diff = new Date(value).getTime() - Date.now();
    if (!Number.isFinite(diff)) return 'ETA not available';
    const totalMinutes = Math.floor(Math.abs(diff) / 60000);
    const days = Math.floor(totalMinutes / 1440), hours = Math.floor((totalMinutes % 1440) / 60), minutes = totalMinutes % 60;
    const duration = days ? `${days}d ${hours}h` : hours ? `${hours}h ${minutes}m` : `${minutes}m`;
    return diff >= 0 ? `Estimated arrival in ${duration}` : `ETA passed by ${duration}`;
  }

  function globalMapPopupHtml(shipment, pointKind) {
    const checkpoint = shipmentMapPoints(shipment).checkpoint;
    const checkpointLabel = checkpoint ? `${checkpoint.name}${checkpoint.country ? ', ' + checkpoint.country : ''} · ${dateFmt(checkpoint.time, {time:true})}` : 'No checkpoint coordinates recorded';
    const eta = shipment.status === 'DELIVERED' ? '<span class="severity-badge severity-on_time">DELIVERED</span>' : severityBadge(etaAssessment(shipment).severity);
    return `<div class="global-map-popup">
      <div class="global-map-popup-head"><strong>${esc(shipment.shipment_number || 'Shipment')}</strong>${statusBadge(shipment.status)}</div>
      <div class="global-map-popup-meta">${esc(carrierName(shipment))} · ${esc(customerName(shipment))}</div>
      <div class="global-map-popup-route"><span>${esc(routeName(shipment))}</span><small>Selected point: ${esc(human(pointKind))}</small></div>
      <div class="global-map-popup-row"><span>Last checkpoint</span><strong>${esc(checkpointLabel)}</strong></div>
      <div class="global-map-popup-row"><span>ETA</span><strong>${esc(dateFmt(shipment.status === 'DELIVERED' ? shipment.delivered_at : (shipment.current_eta || shipment.expected_arrival_at), {time:true, year:true}))}</strong></div>
      <div class="global-map-popup-row"><span>Arrival outlook</span><strong>${esc(etaRemainingLabel(shipment))}</strong></div>
      <div class="global-map-popup-bottom">${eta}<button type="button" class="btn-link" data-global-map-view="${Number(shipment.id)}">View shipment details →</button></div>
    </div>`;
  }

  function bindGlobalMapPopup(marker) {
    marker.on('popupopen', event => {
      event.popup.getElement()?.querySelectorAll('[data-global-map-view]').forEach(button => {
        button.addEventListener('click', () => viewShipment(button.dataset.globalMapView));
      });
    });
  }

  async function mountGlobalShipmentMap(host) {
    const mapElement = host.querySelector('#global-shipment-map');
    if (!mapElement) return;
    const summary = host.querySelector('#global-map-summary');
    const count = host.querySelector('#global-map-count');
    try {
      const loaded = await fetchAllMapShipments();
      state.globalMapShipments = loaded.items;
      state.globalMapTotal = loaded.total;
      state.globalMapTruncated = loaded.truncated;
      if (!window.L) {
        mapElement.innerHTML = '<div class="map-fallback-empty"><strong>Map temporarily unavailable</strong><span>The Leaflet map library could not be loaded. Shipment data remains available in the shipment directory.</span></div>';
        summary.textContent = 'Map library unavailable; saved shipment data is unchanged.';
        return;
      }

      const customer = state.user.role === 'customer';
      const carrierSelect = host.querySelector('#global-map-carrier');
      if (carrierSelect) {
        const carriers = new Map();
        state.globalMapShipments.forEach(s => { if (s.carrier?.id) carriers.set(String(s.carrier.id), s.carrier.name || 'Carrier'); });
        carrierSelect.innerHTML = '<option value="">All carriers</option>' + Array.from(carriers.entries()).sort((a,b)=>a[1].localeCompare(b[1])).map(([id,name])=>`<option value="${esc(id)}">${esc(name)}</option>`).join('');
      }

      const map = window.L.map(mapElement, {scrollWheelZoom:true, preferCanvas:true}).setView([22, 10], 2);
      state.map = map;
      const tiles = window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:18, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(map);
      tiles.on('tileerror', () => { const warning = host.querySelector('#global-map-tile-warning'); if (warning) warning.hidden = false; });
      const layer = window.L.featureGroup().addTo(map);
      state.globalMapLayer = layer;
      let bounds = [];

      const search = host.querySelector('#global-map-search');
      const statusFilter = host.querySelector('#global-map-status');
      const delayFilter = host.querySelector('#global-map-delay');
      const fitButton = host.querySelector('#global-map-fit');
      const clearButton = host.querySelector('#global-map-clear');

      function getFilteredShipments() {
        const term = (search?.value || '').trim().toLowerCase();
        const status = statusFilter?.value || '', carrier = carrierSelect?.value || '', delay = delayFilter?.value || '';
        return state.globalMapShipments.filter(s => {
          if (status && s.status !== status) return false;
          if (carrier && String(s.carrier_id || s.carrier?.id || '') !== String(carrier)) return false;
          const delayed = etaAssessment(s).delayed;
          if (delay === '1' && !delayed) return false;
          if (delay === '0' && delayed) return false;
          if (term && ![s.shipment_number, customerName(s), carrierName(s), routeName(s), s.cargo_type].join(' ').toLowerCase().includes(term)) return false;
          return true;
        });
      }

      function renderMap() {
        const filtered = getFilteredShipments();
        layer.clearLayers(); bounds = [];
        const buckets = new Map();
        let checkpointCount = 0, noCoordinatesCount = 0, plottedCount = 0;
        const addPoint = (shipment, kind, point) => {
          if (!point) return;
          const key = `${kind}:${point.lat.toFixed(4)}:${point.lng.toFixed(4)}`;
          if (!buckets.has(key)) buckets.set(key, {kind, point, entries:[]});
          buckets.get(key).entries.push({shipment, kind});
          bounds.push([point.lat, point.lng]);
        };

        filtered.forEach(shipment => {
          const p = shipmentMapPoints(shipment), color = mapRouteColor(shipment);
          if (p.checkpoint) checkpointCount++;
          if (!p.origin && !p.destination && !p.checkpoint) noCoordinatesCount++; else plottedCount++;
          addPoint(shipment, 'origin', p.origin);
          addPoint(shipment, 'checkpoint', p.checkpoint);
          addPoint(shipment, 'destination', p.destination);
          // Solid connector ends at the last saved checkpoint; dashed connector points toward the destination.
          if (p.origin && p.checkpoint && !mapPointsEqual(p.origin,p.checkpoint)) {
            window.L.polyline([[p.origin.lat,p.origin.lng],[p.checkpoint.lat,p.checkpoint.lng]], {color,weight:3,opacity:.86,lineCap:'round'}).addTo(layer);
          }
          if (p.checkpoint && p.destination && !mapPointsEqual(p.checkpoint,p.destination)) {
            window.L.polyline([[p.checkpoint.lat,p.checkpoint.lng],[p.destination.lat,p.destination.lng]], {color,weight:2.6,opacity:.82,dashArray:'7 7',lineCap:'round'}).addTo(layer);
          } else if (!p.checkpoint && p.origin && p.destination && !mapPointsEqual(p.origin,p.destination)) {
            window.L.polyline([[p.origin.lat,p.origin.lng],[p.destination.lat,p.destination.lng]], {color,weight:2.6,opacity:.7,dashArray:'7 7',lineCap:'round'}).addTo(layer);
          } else if (!p.origin && p.checkpoint && p.destination && !mapPointsEqual(p.checkpoint,p.destination)) {
            window.L.polyline([[p.checkpoint.lat,p.checkpoint.lng],[p.destination.lat,p.destination.lng]], {color,weight:2.6,opacity:.7,dashArray:'7 7',lineCap:'round'}).addTo(layer);
          }
        });

        const styles = {origin:{label:'O',title:'Origin'},checkpoint:{label:'C',title:'Last saved checkpoint'},destination:{label:'D',title:'Destination'}};
        buckets.forEach(bucket => {
          const style = styles[bucket.kind], multiple = bucket.entries.length > 1;
          const html = multiple
            ? `<span class="global-map-pin global-map-pin-${bucket.kind} global-map-pin-cluster"><b>${style.label}</b><em>${bucket.entries.length}</em></span>`
            : `<span class="global-map-pin global-map-pin-${bucket.kind}">${style.label}</span>`;
          const marker = window.L.marker([bucket.point.lat,bucket.point.lng], {icon:window.L.divIcon({className:'global-map-leaflet-icon',html,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-15]}),title:`${style.title}: ${bucket.point.name}`,riseOnHover:true}).addTo(layer);
          const place = `${bucket.point.name}${bucket.point.country ? ', ' + bucket.point.country : ''}`;
          const popup = multiple
            ? `<div class="global-map-cluster-popup"><strong>${style.title} · ${bucket.entries.length} shipments</strong><div class="global-map-cluster-place">${esc(place)}</div>${bucket.entries.slice(0,25).map(entry=>`<div class="global-map-cluster-row"><div><b>${esc(entry.shipment.shipment_number || 'Shipment')}</b><small>${esc(carrierName(entry.shipment))} · ${esc(routeName(entry.shipment))}</small></div><button type="button" class="btn-link" data-global-map-view="${Number(entry.shipment.id)}">View →</button></div>`).join('')}${bucket.entries.length>25?`<small class="global-map-cluster-more">${bucket.entries.length-25} more shipments at this point.</small>`:''}</div>`
            : globalMapPopupHtml(bucket.entries[0].shipment,bucket.kind);
          marker.bindPopup(popup,{maxWidth:350});
          bindGlobalMapPopup(marker);
        });

        summary.textContent = `${filtered.length} shipments visible · ${plottedCount} with saved coordinates · ${checkpointCount} with a saved checkpoint · ${noCoordinatesCount} awaiting coordinates${loaded.truncated ? ` · Loaded latest ${state.globalMapShipments.length} of ${loaded.total}; narrow the view to inspect.` : ''}`;
        count.textContent = `${filtered.length} / ${state.globalMapTotal} shipments`;
        if (bounds.length >= 2) map.fitBounds(window.L.latLngBounds(bounds).pad(0.12),{maxZoom:5});
        else if (bounds.length === 1) map.setView(bounds[0],5);
        else map.setView([22,10],2);
        setTimeout(()=>map.invalidateSize(),100);
      }

      search?.addEventListener('input',renderMap);
      [statusFilter,carrierSelect,delayFilter].filter(Boolean).forEach(select=>select.addEventListener('change',renderMap));
      fitButton?.addEventListener('click',()=>{
        if(bounds.length>=2)map.fitBounds(window.L.latLngBounds(bounds).pad(0.12),{maxZoom:5});
        else if(bounds.length===1)map.setView(bounds[0],5); else map.setView([22,10],2);
      });
      clearButton?.addEventListener('click',()=>{
        if(search)search.value=''; if(statusFilter)statusFilter.value=''; if(carrierSelect)carrierSelect.value=''; if(delayFilter)delayFilter.value=''; renderMap();
      });
      renderMap();
    } catch (error) {
      mapElement.innerHTML = `<div class="map-fallback-empty"><strong>Couldn’t load shipment map</strong><span>${esc(error.message || 'Check the connection and retry.')}</span><button type="button" class="btn btn-secondary btn-sm" id="global-map-retry">Try again</button></div>`;
      summary.textContent='Shipment list and map data could not be loaded.';
      count.textContent='Map unavailable';
      mapElement.querySelector('#global-map-retry')?.addEventListener('click',()=>mountGlobalShipmentMap(host));
    }
  }

  async function renderDashboard(host) {
    const response=await api('/dashboard'); const data=response.data||{}; const stats=data.stats||{};
    const customer=state.user.role==='customer';
    const title=customer?'Your shipments, in view':state.user.role==='operator'?'Operations overview':'Global overview';
    const subtitle=customer?`Welcome back, ${state.user.name}. Here’s the latest for your organization.`:state.user.role==='operator'?`Good afternoon, ${state.user.name}. Here’s what needs your attention today.`:'Your network at a glance. Every shipment, every exception, one clear picture.';
    const action=state.user.role==='operator'?actionBtn('Create shipment','go-create','plus'):customer?actionBtn('View my shipments','go-shipments','arrow') : '';
    const cards=customer
      ? [statCard('My shipments',stats.total_shipments||0,`${state.user.name} only`,'shipments'),statCard('In transit',stats.in_transit||0,`Of ${stats.total_shipments||0} shipments`,'tracking'),statCard('Delivered',stats.delivered||0,`Of ${stats.total_shipments||0} shipments`,'check'),statCard('Delayed',stats.delayed||0,`${stats.active_shipments?Math.round((stats.delayed/stats.active_shipments)*100):0}% of active shipments`,'clock')]
      : [statCard('Total shipments',stats.total_shipments||0,'All-time shipment portfolio','shipments'),statCard('In transit',stats.in_transit||0,`${stats.total_shipments?((stats.in_transit/stats.total_shipments)*100).toFixed(1):'0.0'}% of total shipments`,'tracking'),statCard('Delivered',stats.delivered||0,`${stats.total_shipments?((stats.delivered/stats.total_shipments)*100).toFixed(1):'0.0'}% of total shipments`,'check'),statCard('Delayed',stats.delayed||0,`${stats.delayed||0} of ${stats.active_shipments||0} active`,'clock'),statCard('Open exceptions',stats.open_exceptions||0,'OPEN + INVESTIGATING','exceptions')];
    const recent=data.recent_shipments||[];
    const delayed=data.delayed_shipments||[];
    const exceptions=data.open_exceptions||[];
    const byStatus=data.charts?.shipments_by_status||[];
    const byCarrier=data.charts?.shipments_by_carrier||[];
    const orgAlert=customer ? (delayed.length ? `<div class="notice warning"><span class="notice-icon">${icon('info')}</span><div><strong>${esc(delayed[0].shipment_number)} · Revised arrival</strong><br>Current ETA: ${dateFmt(delayed[0].current_eta||delayed[0].expected_arrival_at,{year:true})}. Your operations team is monitoring this shipment.</div></div>`:'') : '';
    const delayedPanel=customer?'':`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Needs attention</h3><p class="panel-subtitle">${delayed.length} delayed shipments · ranked by delay</p></div><button class="panel-action" data-nav="shipments">View delayed →</button></div>${delayed.length?delayed.slice(0,4).map(s=>{const eta=etaAssessment(s);return `<div class="exception-card"><div class="exception-card-head"><div><button class="btn-link cell-primary" data-action="view-shipment" data-id="${s.id}">${esc(s.shipment_number)}</button><div class="cell-secondary">${esc(customerName(s))} · ${esc(routeName(s))}</div></div><div style="text-align:right">${severityBadge(eta.severity)}<div class="cell-secondary">+${Math.round(eta.hours*10)/10}h</div></div></div></div>`}).join(''):'<div class="muted small">No delayed shipments.</div>'}</section>`;
    const quickActions=state.user.role==='operator'?`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Quick actions</h3><p class="panel-subtitle">Keep your shipment data moving</p></div></div><div class="info-list"><button class="btn btn-secondary" data-nav="create" style="justify-content:flex-start">${icon('plus')} Create shipment</button><button class="btn btn-secondary" data-nav="tracking" style="justify-content:flex-start">${icon('tracking')} Add tracking event</button><button class="btn btn-secondary" data-action="go-shipments" style="justify-content:flex-start">${icon('clock')} Update ETA</button></div><div class="notice" style="margin:15px 0 0"><span class="notice-icon">${icon('info')}</span><div><strong>Data freshness</strong><br>Latest saved updates are shown from the API.</div></div></section>`:
      customer?`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Your account</h3><p class="panel-subtitle">Organization and shipment scope</p></div></div><div class="avatar" style="height:44px;width:44px;margin-bottom:10px">${esc(initial(state.user.name))}</div><div class="strong">${esc(state.user.name)}</div><div class="cell-secondary">${esc(state.user.email)}</div><div class="notice" style="margin-top:14px"><span class="notice-icon">${icon('info')}</span><div>Need help with a shipment? Contact your CargoTrace operations team.</div></div></section>`:
      `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Delay rate</h3><p class="panel-subtitle">Active shipment delays</p></div></div><div class="metric-large">${Number(stats.delay_rate||0).toFixed(1)}%</div><div class="metric-sub">${stats.delayed||0} delayed / ${stats.active_shipments||0} active shipments</div><div class="bar-track" style="height:9px;margin-top:14px"><div class="bar-fill" style="width:${Math.min(100,stats.delay_rate||0)}%"></div></div><div style="margin-top:17px;padding-top:14px;border-top:1px solid var(--line)"><div class="muted tiny">Exception rate</div><div class="metric-large" style="font-size:21px;margin-top:5px">${Number(stats.exception_rate||0).toFixed(1)}%</div><div class="metric-sub">${stats.open_exceptions||0} unresolved exceptions in this portfolio</div></div></section>`;
    const exceptionPanel=`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Open exceptions</h3><p class="panel-subtitle">${exceptions.length} unresolved · prioritize high-severity disruptions</p></div><span class="tiny muted">${state.user.role==='admin'?'Read-only overview':'Manage exceptions'}</span></div>${exceptionListHtml(exceptions,state.user.role==='admin')}</section>`;
    const recentPanel=`<section class="panel section-spacer"><div class="panel-head"><div><h3 class="panel-title">Recent shipments</h3><p class="panel-subtitle">Latest created shipments across ${customer?'your account':'the authorized portfolio'}</p></div><button class="panel-action" data-nav="shipments">View all shipments →</button></div>${shipmentTable(recent)}</section>`;
    const customerNotifications=`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Unread notifications</h3><p class="panel-subtitle">${stats.unread_notifications||0} updates waiting for you</p></div><button class="panel-action" data-nav="notifications">View notifications →</button></div>${await customerNotificationPreview()}</section>`;
    const customerAccess=`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Your account</h3><p class="panel-subtitle">Managed by your administrator</p></div></div><div class="avatar" style="height:44px;width:44px;margin-bottom:10px">${esc(initial(state.user.name))}</div><div class="strong">${esc(state.user.name)}</div><div class="cell-secondary">${esc(state.user.email)}</div><div class="notice" style="margin-top:14px"><span class="notice-icon">${icon('info')}</span><div>Need help with a shipment? Contact your CargoTrace operations team.</div></div></section>`;
    const adminWidgets=`<div class="grid-3 section-spacer"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Shipments by status</h3><p class="panel-subtitle">${stats.total_shipments||0} shipments · current lifecycle</p></div></div>${statusChartHtml(byStatus)}</section><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Shipments by carrier</h3><p class="panel-subtitle">All-time volume · ${stats.total_shipments||0} shipments</p></div></div>${carrierChartHtml(byCarrier)}</section>${quickActions}</div><div class="grid-2 section-spacer">${delayedPanel}${exceptionPanel}</div>${recentPanel}`;
    const operatorWidgets=`<div class="grid-2-1 section-spacer">${delayedPanel}${quickActions}</div>${recentPanel}<div class="section-spacer">${exceptionPanel}</div>`;
    const customerWidgets=`${recentPanel}<div class="grid-2 section-spacer">${customerNotifications}${customerAccess}</div>`;
    host.innerHTML = `${heading(state.user.role==='admin'?'Global operations':state.user.role==='operator'?'Operations':'Customer portal',title,subtitle,action)}${orgAlert}<div class="stats-grid ${customer?'customer-stats':''}">${cards.join('')}</div>${globalMapPanelHtml(customer)}${customer?customerWidgets:state.user.role==='operator'?operatorWidgets:adminWidgets}`;
    bindCommonActions(host);
    await mountGlobalShipmentMap(host);
  }
  async function customerNotificationPreview(){
    const response=await api('/notifications?per_page=3'); const items=response.data||[];
    if(!items.length)return '<div class="muted small">No notifications yet.</div>';
    return items.map(n=>`<div class="notification-item"><div class="notification-icon">${icon('bell')}</div><div class="notification-main"><strong>${esc(n.title)}</strong><p>${esc(n.message)}</p><span class="notification-meta">${dateFmt(n.created_at,{time:true})}</span></div>${!n.read_at?'<span class="unread-dot"></span>':''}</div>`).join('');
  }
  function bindCommonActions(host=document) {
    host.querySelectorAll('[data-action="view-shipment"]').forEach(btn=>btn.addEventListener('click',()=>viewShipment(btn.dataset.id)));
    host.querySelectorAll('[data-nav]').forEach(btn=>btn.addEventListener('click',()=>navigate(btn.dataset.nav)));
    host.querySelectorAll('[data-action="go-create"]').forEach(btn=>btn.addEventListener('click',()=>navigate('create')));
    host.querySelectorAll('[data-action="go-shipments"]').forEach(btn=>btn.addEventListener('click',()=>navigate('shipments')));
    host.querySelectorAll('[data-action="manage-exception"]').forEach(btn=>btn.addEventListener('click',()=>manageException(btn.dataset.id)));
  }

  async function renderShipments(host) {
    const isCustomer=state.user.role==='customer';
    if(isCustomer) return renderCustomerWorkspace(host);
    const isOperator=state.user.role==='operator';
    const query={search:state.filters.search||'',status:state.filters.status||'',carrier_id:state.filters.carrier_id||'',delayed:state.filters.delayed||'',per_page:15,page:state.currentPage};
    const [response,carrierResponse]=await Promise.all([api(`/shipments${queryString(query)}`),api('/carriers?per_page=100').catch(()=>({data:[]}))]);
    const {items,meta}=paginator(response); const carriers=carrierResponse.data||[];
    const toolbar=`<form id="shipment-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="search" placeholder="Search shipment ID or cargo" value="${esc(query.search)}"></div><select class="control" name="status"><option value="">All statuses</option>${STATUS_FLOW.map(s=>`<option value="${s}" ${query.status===s?'selected':''}>${s}</option>`).join('')}</select>${!isCustomer?`<select class="control" name="carrier_id"><option value="">All carriers</option>${carriers.map(c=>`<option value="${c.id}" ${String(query.carrier_id)===String(c.id)?'selected':''}>${esc(c.name)}</option>`).join('')}</select>`:''}<select class="control" name="delayed"><option value="">Delayed: all</option><option value="1" ${query.delayed==='1'?'selected':''}>Delayed only</option><option value="0" ${query.delayed==='0'?'selected':''}>Not delayed</option></select><button class="btn btn-secondary btn-sm" type="submit">${icon('filter')} Filter</button><button class="btn btn-quiet btn-sm" type="button" id="clear-shipment-filters">Clear</button></form>`;
    const title=isCustomer?'My shipments':'Shipments';
    host.innerHTML=`${heading(isCustomer?'Customer portal':isOperator?'Operations':'Global operations',title,isCustomer?'Shipment visibility for your account. Track progress and plan with confidence.':'Plan, monitor and manage every shipment across your network.',isOperator?actionBtn('Create shipment','go-create','plus'):isCustomer?'':`<span class="tiny muted">Global read-only portfolio</span>`)}
      ${isCustomer?`<div class="notice"><span class="notice-icon">${icon('info')}</span><div><strong>Customer view</strong><br>Only shipments assigned to your account are shown. Shipment changes are managed by the operations team.</div></div>`:`<div class="notice"><span class="notice-icon">${icon('info')}</span><div><strong>Shipment portfolio</strong><br>${meta.total} shipments · ${isOperator?'Operator access includes shipment operations, tracking and ETA changes.':'Administrator view is read-only for operational shipment data.'}</div></div>`}
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">${isCustomer?'Your shipment portfolio':'Shipment directory'}</h3><p class="panel-subtitle">${meta.total} shipments · ${isCustomer?'account-scoped visibility':'all customers in the authorized portfolio'}</p></div><div class="tiny muted">${meta.total} records</div></div>
      <div class="toolbar" style="margin-bottom:12px"><button class="btn btn-quiet btn-sm" data-filter-tab="">All shipments (${meta.total})</button><button class="btn btn-secondary btn-sm" data-filter-tab="ontime">On time</button><button class="btn btn-secondary btn-sm" data-filter-tab="delayed">Delayed</button><button class="btn btn-secondary btn-sm" data-filter-tab="delivered">Delivered</button></div>${toolbar}${shipmentTable(items)}${paginatorHtml(meta,'shipments-page')}</section>`;
    document.getElementById('shipment-filter-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.filters={...state.filters,search:f.get('search'),status:f.get('status'),carrier_id:f.get('carrier_id')||'',delayed:f.get('delayed')};state.currentPage=1;await renderPage();});
    document.getElementById('clear-shipment-filters').addEventListener('click',async()=>{state.filters={};state.currentPage=1;await renderPage();});
    host.querySelectorAll('[data-filter-tab]').forEach(btn=>btn.addEventListener('click',async()=>{
      const tab=btn.dataset.filterTab;state.filters={...state.filters,status:tab==='delivered'?'DELIVERED':'',delayed:tab==='delayed'?'1':tab==='ontime'?'0':''};state.currentPage=1;await renderPage();
    }));
    bindCommonActions(host);
    host.querySelectorAll('[data-action="shipments-page"]').forEach(btn=>btn.addEventListener('click',async()=>{state.currentPage=Number(btn.dataset.page);await renderPage();}));
  }
  async function loadMasterData(){
    const [customers,carriers,locations]=await Promise.all([
      api('/customers?per_page=100').catch(()=>({data:[]})),
      api('/carriers?active_only=1&per_page=100').catch(()=>({data:[]})),
      api('/locations?per_page=100').catch(()=>({data:[]})),
    ]);
    return {customers:customers.data||[],carriers:carriers.data||[],locations:locations.data||[]};
  }
  function locationOption(location){return `<option value="${location.id}">${esc(location.name)}${location.city?` · ${esc(location.city)}`:''}${location.country?`, ${esc(location.country)}`:''}${location.code?` · ${esc(location.code)}`:''}</option>`;}
  function carrierOption(carrier){return `<option value="${carrier.id}">${esc(carrier.name)} · ${esc(carrier.code)}</option>`;}
  async function renderShipmentForm(host, existing=null) {
    const isEdit=!!existing;
    const master=await loadMasterData();
    const selected=(field,id)=>String(existing?.[field]||'')===String(id)?'selected':'';
    const dateNow=inputDate(existing?.expected_departure_at || new Date(Date.now()+86400000).toISOString());
    const arrival=inputDate(existing?.expected_arrival_at || new Date(Date.now()+7*86400000).toISOString());
    host.innerHTML=`${heading('Operations',isEdit?'Edit shipment':'Create shipment',isEdit?`${existing.shipment_number} · Update shipment details.`:'Start with the essentials. Tracking and exceptions can be added after creation.',`<button class="btn btn-secondary" data-action="back-shipments">${icon('back')} Back to shipments</button>`)}
      <div class="grid-2-1"><section class="panel"><form id="shipment-create-form">
        <div class="panel-head"><div><h3 class="panel-title">Customer &amp; carrier</h3><p class="panel-subtitle">Required fields are marked with *</p></div></div>
        <div class="form-grid">
          ${!isEdit?`<div class="form-field"><label>Customer <span class="req">*</span></label><select name="customer_record_id" required><option value="">Select customer record</option>${master.customers.map(c=>`<option value="${c.id}">${esc(c.company_name||c.name)}${c.email?` · ${esc(c.email)}`:' · Walk-in / no login'}</option>`).join('')}</select><button type="button" class="btn btn-secondary btn-sm" data-action="add-customer-record" style="margin-top:7px">+ Add customer</button></div>`:`<div class="form-field"><label>Customer</label><input value="${esc(existing.customerRecord?.company_name||existing.customerRecord?.name||existing.customer?.name||'')}" disabled></div>`}
          <div class="form-field"><label>Carrier <span class="req">*</span></label><select name="carrier_id" required><option value="">Select carrier</option>${master.carriers.map(c=>`<option value="${c.id}" ${selected('carrier_id',c.id)}>${esc(c.name)} · ${esc(c.code)}</option>`).join('')}</select></div>
        </div>
        <div class="panel-head" style="margin-top:12px"><div><h3 class="panel-title">Route &amp; schedule</h3><p class="panel-subtitle">Use UTC for expected departure and arrival times.</p></div></div>
        <div class="form-grid">
          <div class="form-field"><label>Origin <span class="req">*</span></label><select name="origin_location_id" required><option value="">Select origin</option>${master.locations.map(l=>`<option value="${l.id}" ${selected('origin_location_id',l.id)}>${esc(l.name)} · ${esc(l.code||l.city||l.country||'')}</option>`).join('')}</select></div>
          <div class="form-field"><label>Destination <span class="req">*</span></label><select name="destination_location_id" required><option value="">Select destination</option>${master.locations.map(l=>`<option value="${l.id}" ${selected('destination_location_id',l.id)}>${esc(l.name)} · ${esc(l.code||l.city||l.country||'')}</option>`).join('')}</select></div>
          <div class="form-field"><label>Expected departure · UTC <span class="req">*</span></label><input name="expected_departure_at" type="datetime-local" required value="${dateNow}"></div>
          <div class="form-field">${isEdit?`<label>Expected arrival · original / locked</label><input value="${dateFmt(existing.expected_arrival_at,{time:true})}" disabled><small>Use Update ETA to revise the current estimate. The original commitment stays unchanged.</small>`:`<label>Expected arrival · UTC <span class="req">*</span></label><input name="expected_arrival_at" type="datetime-local" required value="${arrival}">`}</div>
        </div>
        <div class="panel-head" style="margin-top:10px"><div><h3 class="panel-title">Cargo details</h3><p class="panel-subtitle">Weight and volume must be greater than zero.</p></div></div>
        <div class="form-grid">
          <div class="form-field full"><label>Cargo type <span class="req">*</span></label><input name="cargo_type" required value="${esc(existing?.cargo_type||'')}" placeholder="e.g. Consumer goods"></div>
          <div class="form-field"><label>Package count <span class="req">*</span></label><input name="package_count" type="number" min="1" required value="${esc(existing?.package_count||1)}"></div>
          <div class="form-field"><label>Weight <span class="req">*</span></label><div style="display:flex;gap:6px"><input name="total_weight" type="number" step="0.001" min="0.001" required value="${esc(existing?.total_weight||'')}" placeholder="0.000"><select name="weight_unit" style="max-width:85px"><option ${existing?.weight_unit==='KG'?'selected':''}>KG</option><option ${existing?.weight_unit==='LB'?'selected':''}>LB</option></select></div></div>
          <div class="form-field"><label>Volume <span class="req">*</span></label><div style="display:flex;gap:6px"><input name="total_volume" type="number" step="0.001" min="0.001" required value="${esc(existing?.total_volume||'')}" placeholder="0.000"><select name="volume_unit" style="max-width:85px"><option ${existing?.volume_unit==='CBM'?'selected':''}>CBM</option><option ${existing?.volume_unit==='FT3'?'selected':''}>FT3</option></select></div></div>
          <div class="form-field full"><label>Cargo description</label><textarea name="cargo_description" placeholder="Optional customer-friendly cargo description">${esc(existing?.cargo_description||'')}</textarea></div>
          <div class="form-field full"><label>Internal notes</label><textarea name="notes" placeholder="Operational notes">${esc(existing?.notes||'')}</textarea><small>Internal notes are not shown in the customer view.</small></div>
        </div>
        <div class="form-actions"><button type="button" class="btn btn-secondary" data-action="back-shipments">Cancel</button><button class="btn" type="submit" id="save-shipment">${isEdit?'Save changes':'Create shipment'}</button></div>
      </form></section>
      <aside class="panel"><div class="panel-head"><div><h3 class="panel-title">Shipment preview</h3><p class="panel-subtitle">${isEdit?'Current saved shipment':'New shipment · not yet saved'}</p></div></div><div class="exception-card"><span class="status-badge status-created">${esc(existing?.status||'CREATED')}</span><div class="strong" style="margin-top:10px">${esc(existing?.shipment_number||'New shipment')}</div><div class="cell-secondary">${esc(existing?.customer?.name||'Select a customer')}</div><div class="route-summary" style="margin-top:12px"><div><div class="route-place">${esc(existing?.origin?.city||'Origin')}</div><div class="route-city">Origin</div></div><div class="route-arrow">→</div><div><div class="route-place">${esc(existing?.destination?.city||'Destination')}</div><div class="route-city">Destination</div></div></div></div><div class="notice" style="margin-top:14px"><span class="notice-icon">${icon('info')}</span><div><strong>What happens next?</strong><br>${isEdit?'Changes are saved to the shipment record and an audit entry is retained.':'Creating a shipment sets its lifecycle to CREATED and adds the initial tracking event.'}</div></div><div class="notice"><span class="notice-icon">${icon('check')}</span><div><strong>Role boundary</strong><br>Only Logistics Operators can create and edit shipment records. Customer visibility remains read-only.</div></div></aside></div>`;
    host.querySelectorAll('[data-action="back-shipments"]').forEach(btn=>btn.addEventListener('click',()=>navigate('shipments')));
    document.getElementById('shipment-create-form').addEventListener('submit',async e=>{
      e.preventDefault(); const form=e.currentTarget; const f=new FormData(form); const submit=document.getElementById('save-shipment'); submit.disabled=true;submit.textContent='Saving…';
      const body={
        ...(isEdit?{}:{customer_record_id:Number(f.get('customer_record_id'))}),carrier_id:Number(f.get('carrier_id')),
        origin_location_id:Number(f.get('origin_location_id')),destination_location_id:Number(f.get('destination_location_id')),
        cargo_type:f.get('cargo_type').trim(),cargo_description:f.get('cargo_description')||null,
        package_count:Number(f.get('package_count')),total_weight:Number(f.get('total_weight')),weight_unit:f.get('weight_unit'),total_volume:Number(f.get('total_volume')),volume_unit:f.get('volume_unit'),
        expected_departure_at:localIso(f.get('expected_departure_at')),
        notes:f.get('notes')||null,
      };
      if(!isEdit) body.expected_arrival_at=localIso(f.get('expected_arrival_at'));
      try{
        const result=await api(isEdit?`/shipments/${existing.id}`:'/shipments',{method:isEdit?'PATCH':'POST',body});
        showToast(isEdit?'Shipment updated successfully.':'Shipment created successfully.');
        const shipment=result.data; if(shipment?.id) await viewShipment(shipment.id); else navigate('shipments');
      }catch(err){showToast(err.message,'error');submit.disabled=false;submit.textContent=isEdit?'Save changes':'Create shipment';}
    });
    host.querySelector('[data-action="add-customer-record"]')?.addEventListener('click',openCustomerRecordDrawer);
  }

  function openCustomerRecordDrawer(){
    openDrawer('Add customer record','Create a customer directory entry. A login account is optional; this supports walk-in customers.',`<div class="form-field"><label>Customer name <span class="req">*</span></label><input name="name" required maxlength="255" placeholder="Contact or customer name"></div><div class="form-field"><label>Company / organization</label><input name="company_name" maxlength="255" placeholder="Company name (optional)"></div><div class="form-grid"><div class="form-field"><label>Email</label><input name="email" type="email" maxlength="255" placeholder="Email (optional)"></div><div class="form-field"><label>Phone</label><input name="phone" maxlength="40" placeholder="Phone (optional)"></div><div class="form-field"><label>City</label><input name="city" maxlength="120"></div><div class="form-field"><label>Country</label><input name="country" maxlength="120"></div></div><div class="form-field"><label>Address</label><textarea name="address" maxlength="2000"></textarea></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>This creates a customer record only. It does not create a login account or grant access to customer portal.</div></div>`,async f=>{
      const body={name:f.get('name').trim(),company_name:f.get('company_name')||null,email:f.get('email')||null,phone:f.get('phone')||null,city:f.get('city')||null,country:f.get('country')||null,address:f.get('address')||null};
      const response=await api('/customers',{method:'POST',body});
      const record=response.data;
      const select=document.querySelector('#shipment-create-form [name="customer_record_id"]');
      if(select){const option=document.createElement('option');option.value=record.id;option.textContent=record.company_name||record.name;select.appendChild(option);select.value=String(record.id);}
      closeDrawer();showToast('Customer record created.');
    },'Save customer');
  }

  async function viewShipment(id){try{const response=await api(`/shipments/${id}`);state.selectedShipment=response.data;state.page='detail';state.pageTitle=titleFor('detail');document.getElementById('breadcrumb-current').textContent=state.pageTitle;ROOT.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.nav==='shipments'));await renderPage();}catch(err){showToast(err.message,'error');}}

  function lifecycleHtml(shipment){
    const current=STATUS_FLOW.indexOf(shipment.status); const fields=['created_at','booked_at','picked_up_at','in_transit_at','delivered_at'];
    return `<div class="lifecycle">${STATUS_FLOW.map((status,i)=>`<div class="life-step ${i<current?'done':i===current?'current':''}"><div class="life-track"><span style="width:${i<current?100:i===current?55:0}%"></span></div><div class="life-name">${status}</div><div class="life-date">${dateFmt(shipment[fields[i]],{time:false,zone:false}) || (i===current?'Current':'Pending')}</div></div>`).join('')}</div>`;
  }
  function eventHtml(event,index){
    const meta=event.metadata||{};
    const savedLocation=event.location?`${event.location.name || event.location.city || 'Location'}${event.location.country?', '+event.location.country:''}`:'';
    const loc=meta.location_name || savedLocation || (event.latitude!=null?`${Number(event.latitude).toFixed(4)}, ${Number(event.longitude).toFixed(4)}`:'Location not recorded');
    return `<div class="timeline-event"><div class="timeline-rail"><div class="timeline-dot"></div><div class="timeline-line"></div></div><div class="timeline-main"><strong>${esc(event.status || human(event.event_type||'Tracking event'))}</strong><div class="cell-secondary">${esc(loc)}</div><p>${esc(event.description||'')}</p><small>${esc(event.creator?.name||'CargoTrace')} · ${esc(event.event_type||'')}</small></div><div class="timeline-time">${dateFmt(event.event_time,{time:true})}</div></div>`;
  }
  async function renderShipmentDetail(host){
    let s=state.selectedShipment; if(!s)return navigate('shipments');
    const events=(s.tracking_events||[]).slice().sort((a,b)=>new Date(b.event_time)-new Date(a.event_time));
    const exceptions=s.exceptions||[]; const delivered=s.status==='DELIVERED';
    const rawEta=s.eta_assessment;
    const eta=rawEta?{...rawEta,delayed:Boolean(rawEta.is_delayed),hours:Number(rawEta.delay_hours||0),severity:rawEta.delay_severity||'ON_TIME'}:etaAssessment(s);
    const canOperate=state.user.role==='operator';
    const action=canOperate?`<button class="btn btn-secondary btn-sm" data-action="edit-shipment">${icon('edit')} Edit shipment</button><button class="btn btn-secondary btn-sm" data-action="update-status" ${delivered?'disabled':''}>Update status</button><button class="btn btn-sm" data-action="add-tracking">${icon('plus')} Add tracking event</button><button class="btn btn-secondary btn-sm" data-action="update-eta" ${delivered?'disabled':''}>Update ETA</button><button class="btn btn-secondary btn-sm" data-action="create-exception">Manage exception</button>`:`<button class="btn btn-secondary btn-sm" data-action="back-shipments">${icon('back')} ${state.user.role==='customer'?'Back to my shipments':'Back to shipments'}</button>`;
    host.innerHTML=`${heading(state.user.role==='customer'?'Customer portal':state.user.role==='admin'?'Administration':'Operations',s.shipment_number,`${esc(customerName(s))} · ${esc(s.customer_reference||'No customer reference')} · Created ${dateFmt(s.created_at,{time:false,zone:false})}`,action)}
      <div class="eta-grid">
        <div class="eta-card"><div class="eta-label">Expected arrival · original commitment</div><div class="eta-value">${dateFmt(s.expected_arrival_at,{time:true,zone:false})}</div><div class="eta-note">Original schedule · UTC</div></div>
        <div class="eta-card"><div class="eta-label">${delivered?'Actual delivery time':`Current ETA · ${s.current_eta?'revised':'original estimate'}`}</div><div class="eta-value">${dateFmt(delivered?(s.delivered_at||s.current_eta||s.expected_arrival_at):(s.current_eta||s.expected_arrival_at),{time:true,zone:false})}</div><div class="eta-note">${delivered?'Recorded completion · UTC':esc(s.destination?.name || s.destination?.city || 'Destination')}</div></div>
        <div class="eta-card"><div class="eta-label">${delivered?'Delivery outcome':'Delay · derived from ETA'}</div>${delivered?'<div class="eta-value">Delivered</div><div class="eta-note">Active ETA delay tracking ends at delivery.</div>':`<div style="display:flex;align-items:center;gap:9px"><div class="eta-value">${eta.delayed?`+${Math.round((eta.hours||0)*10)/10}h`:'On time'}</div>${severityBadge(eta.severity)}</div><div class="eta-note">Current ETA − original expected arrival</div>`}</div>
      </div>
      <section class="panel section-spacer"><div class="panel-head"><div><h3 class="panel-title">Shipment lifecycle</h3><p class="panel-subtitle">Sequential lifecycle · delivery is terminal in the normal workflow</p></div>${statusBadge(s.status)}</div>${lifecycleHtml(s)}</section>
      <section class="panel section-spacer" style="padding:0"><div class="map-top"><div><strong>${esc(routeName(s))}</strong><div class="cell-secondary">Recorded checkpoints · select a marker for details</div></div><span>Route view · ${events.length} saved events</span></div>${buildMapContainer(s,events)}<div class="map-legend"><span><i class="legend-dot"></i> Origin</span><span><i class="legend-dot" style="background:#0E9B88"></i> Recorded checkpoint</span><span><i class="legend-dot" style="background:var(--navy)"></i> Destination</span><span>Not live GPS</span></div></section>
      <div class="detail-grid"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Tracking history</h3><p class="panel-subtitle">${events.length} recorded events · newest first · all times UTC</p></div><span class="tiny muted">Append-only history</span></div><div class="timeline">${events.length?events.map(eventHtml).join(''):'<div class="empty-state"><div class="empty-icon">'+icon('tracking')+'</div><strong>No tracking events yet</strong><p>Recorded events will appear here in chronological order.</p></div>'}</div></section>
      <aside style="display:grid;gap:13px"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Shipment information</h3><p class="panel-subtitle">Customer, carrier and cargo details</p></div></div><div class="info-list"><div class="info-row"><span>Customer</span><strong>${esc(customerName(s))}</strong></div><div class="info-row"><span>Carrier</span><strong>${esc(carrierName(s))} · ${esc(s.carrier?.code||'')}</strong></div><div class="info-row"><span>Cargo type</span><strong>${esc(s.cargo_type||'—')}</strong></div><div class="info-row"><span>Weight / volume</span><strong>${fmtNumber(s.total_weight)} ${esc(s.weight_unit||'KG')} / ${fmtNumber(s.total_volume)} ${esc(s.volume_unit||'CBM')}</strong></div><div class="info-row"><span>Packages</span><strong>${fmtNumber(s.package_count)}</strong></div><div class="info-row"><span>Expected departure</span><strong>${dateFmt(s.expected_departure_at,{time:true})}</strong></div><div class="info-row"><span>Customer reference</span><strong>${esc(s.customer_reference||'—')}</strong></div><div class="info-row"><span>Booking reference</span><strong>${esc(s.booking_reference||'—')}</strong></div></div></section>
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Relevant exceptions</h3><p class="panel-subtitle">${exceptions.length} total · severity is independent from ETA delay</p></div>${canOperate?`<button class="panel-action" data-action="create-exception">Manage →</button>`:''}</div>${exceptions.length?exceptions.map(e=>`<div class="exception-card"><div class="exception-card-head"><strong style="font-size:10px;color:var(--navy)">${esc(e.title||human(e.exception_type))}</strong>${severityBadge(e.severity)}</div><div style="margin-top:7px">${exceptionState(e.status)}</div><p>${esc(e.description||'')}</p>${canOperate?`<button class="btn-link" data-action="manage-exception" data-id="${e.id}">Manage exception →</button>`:''}</div>`).join(''):'<div class="muted small">No exceptions recorded for this shipment.</div>'}</section></aside></div>`;
    host.querySelector('[data-action="back-shipments"]')?.addEventListener('click',()=>navigate('shipments'));
    host.querySelector('[data-action="edit-shipment"]')?.addEventListener('click',()=>renderShipmentForm(host,s));
    host.querySelector('[data-action="update-status"]')?.addEventListener('click',()=>openStatusDrawer(s));
    host.querySelector('[data-action="add-tracking"]')?.addEventListener('click',()=>openTrackingDrawer(s));
    host.querySelector('[data-action="update-eta"]')?.addEventListener('click',()=>openEtaDrawer(s));
    host.querySelectorAll('[data-action="create-exception"]').forEach(b=>b.addEventListener('click',()=>openExceptionDrawer(s)));
    host.querySelectorAll('[data-action="manage-exception"]').forEach(b=>b.addEventListener('click',()=>manageException(b.dataset.id,s)));
    bindCommonActions(host);
    initMap(s,events);
  }
  function buildMapContainer(s,events){
    const validPair=(lat,lng)=>lat!==null&&lat!==undefined&&lng!==null&&lng!==undefined&&Number.isFinite(Number(lat))&&Number.isFinite(Number(lng));
    const hasKnown=validPair(s.origin?.latitude,s.origin?.longitude)||validPair(s.destination?.latitude,s.destination?.longitude)||events.some(e=>validPair(e.latitude,e.longitude)||validPair(e.location?.latitude,e.location?.longitude));
    if(!hasKnown)return `<div class="map-fallback-empty"><div class="empty-icon">${icon('map')}</div><strong>Coordinates missing</strong><span>This route cannot be plotted yet. Keep the tracking timeline available; only saved coordinates can be mapped.</span></div><div class="map-disclaimer">No locations have enough saved coordinates for this route.</div>`;
    if(!window.L)return `<div class="map-fallback-empty"><div class="empty-icon">${icon('map')}</div><strong>Map temporarily unavailable</strong><span>Saved coordinates and tracking history are retained. Check your connection and reload to display map tiles.</span></div><div class="map-disclaimer">The map library or tile service could not be loaded. No locations have been invented.</div>`;
    return `<div id="shipment-map" class="map-canvas"></div><div class="map-disclaimer">Recorded checkpoint map · no physical live GPS or direct carrier position feed.</div>`;
  }
  function initMap(s,events){
    const el=document.getElementById('shipment-map'); if(!el || !window.L) return;
    const points=[];
    const valid=(lat,lng)=>validMapPair(lat,lng);
    const add=(name,lat,lng,type,time,description)=>{
      if(valid(lat,lng))points.push({name,lat:Number(lat),lng:Number(lng),type,time,description});
    };
    add(`${s.origin?.city||s.origin?.name||'Origin'} · Origin`,s.origin?.latitude,s.origin?.longitude,'Origin',null,'Shipment origin');
    const chronological=events.slice().reverse();
    const trackingPoints=[];
    chronological.forEach((event,index)=>{
      const loc=event.location||{};
      const meta=event.metadata||{};
      const placeName=meta.location_name||loc.city||loc.name||'Recorded checkpoint';
      const point={name:placeName,lat:event.latitude??loc.latitude,lng:event.longitude??loc.longitude,time:event.event_time,description:event.description};
      if(valid(point.lat,point.lng)){
        const type=index===chronological.length-1?'Last checkpoint':'Tracking event';
        const saved={...point,type,lat:Number(point.lat),lng:Number(point.lng)};
        trackingPoints.push(saved); points.push(saved);
      }
    });
    add(`${s.destination?.city||s.destination?.name||'Destination'} · Destination`,s.destination?.latitude,s.destination?.longitude,'Destination',null,'Shipment destination');
    if(!points.length)return;

    const map=window.L.map(el,{scrollWheelZoom:false,zoomControl:true,preferCanvas:true}); state.map=map;
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
    const latlngs=points.map(point=>[point.lat,point.lng]);
    const origin=points.find(point=>point.type==='Origin');
    const destination=points.find(point=>point.type==='Destination');

    // Solid connectors show the ordered saved checkpoint sequence; dashed line shows the remaining planned connection.
    const recordedPath=[origin,...trackingPoints].filter(Boolean);
    const compactRecorded=recordedPath.filter((point,index)=>index===0||!mapPointsEqual(point,recordedPath[index-1]));
    if(compactRecorded.length>1){
      window.L.polyline(compactRecorded.map(point=>[point.lat,point.lng]),{color:'#0E9B88',weight:3.5,opacity:.88,lineCap:'round',lineJoin:'round'}).addTo(map);
    }
    const lastRecorded=trackingPoints[trackingPoints.length-1]||origin;
    if(lastRecorded&&destination&&!mapPointsEqual(lastRecorded,destination)){
      window.L.polyline([[lastRecorded.lat,lastRecorded.lng],[destination.lat,destination.lng]],{color:'#2563EB',weight:3,opacity:.8,dashArray:'7 7',lineCap:'round'}).addTo(map);
    } else if(!trackingPoints.length&&origin&&destination&&!mapPointsEqual(origin,destination)){
      window.L.polyline([[origin.lat,origin.lng],[destination.lat,destination.lng]],{color:'#2563EB',weight:3,opacity:.75,dashArray:'7 7',lineCap:'round'}).addTo(map);
    }

    points.forEach(point=>{
      const isOrigin=point.type==='Origin',isDestination=point.type==='Destination',isLatest=point.type==='Last checkpoint';
      const kind=isOrigin?'origin':isDestination?'destination':'checkpoint';
      const label=isOrigin?'O':isDestination?'D':isLatest?'C':'T';
      const marker=window.L.marker([point.lat,point.lng],{
        icon:window.L.divIcon({className:'global-map-leaflet-icon',html:`<span class="global-map-pin global-map-pin-${kind}">${label}</span>`,iconSize:[30,30],iconAnchor:[15,15],popupAnchor:[0,-14]}),
        title:`${point.type}: ${point.name}`,
      }).addTo(map);
      marker.bindPopup(`<strong>${esc(point.name)}</strong><br>${esc(isLatest?'Last saved checkpoint':point.type)}${point.time?`<br>${esc(dateFmt(point.time,{time:true}))}`:''}${point.description?`<br>${esc(point.description)}`:''}`);
    });
    map.fitBounds(latlngs,{padding:[28,28],maxZoom:6});
    setTimeout(()=>map.invalidateSize(),120);
  }

  function openDrawer(title,subtitle,bodyHtml,submitHandler,submitLabel='Save changes'){
    const root=document.getElementById('modal-root');
    root.innerHTML=`<div class="modal-layer" id="modal-layer"><aside class="modal-drawer"><div class="modal-head"><div><h2>${esc(title)}</h2><p>${esc(subtitle||'Required fields are marked *')}</p></div><button class="modal-close" data-action="close-drawer" aria-label="Close">×</button></div><div id="drawer-error"></div><form id="drawer-form">${bodyHtml}<div class="modal-footer"><button class="btn btn-secondary" type="button" data-action="close-drawer">Cancel</button><button class="btn" type="submit" id="drawer-submit">${esc(submitLabel)}</button></div></form></aside></div>`;
    const layer=document.getElementById('modal-layer');requestAnimationFrame(()=>layer.classList.add('open'));
    root.querySelectorAll('[data-action="close-drawer"]').forEach(b=>b.addEventListener('click',closeDrawer));
    layer.addEventListener('click',e=>{if(e.target===layer)closeDrawer();});
    document.getElementById('drawer-form').addEventListener('submit',async e=>{e.preventDefault();const button=document.getElementById('drawer-submit');button.disabled=true;button.textContent='Saving…';document.getElementById('drawer-error').innerHTML='';try{await submitHandler(new FormData(e.currentTarget),e.currentTarget);}catch(err){document.getElementById('drawer-error').innerHTML=`<div class="error-banner">${esc(err.message)}</div>`;button.disabled=false;button.textContent=submitLabel;}});
  }
  function closeDrawer(){const layer=document.getElementById('modal-layer');if(layer){layer.classList.remove('open');setTimeout(()=>{document.getElementById('modal-root').innerHTML='';},180);}}
  function openStatusDrawer(s){
    const index=STATUS_FLOW.indexOf(s.status);const next=STATUS_FLOW[index+1];
    if(!next){showToast('This shipment is already DELIVERED.','error');return;}
    openDrawer('Update shipment status',`${s.shipment_number} · ${s.status} → ${next}`,`<div class="notice"><span class="notice-icon">${icon('info')}</span><div>Only the next sequential lifecycle status can be selected. Saving appends a tracking event, audit record and customer notification.</div></div><div class="form-field"><label>Current status</label><input value="${esc(s.status)}" disabled></div><div class="form-field"><label>New status <span class="req">*</span></label><select name="status" required><option value="${next}">${next}</option></select></div><div class="form-field"><label>Event description</label><textarea name="description" placeholder="Add a customer-friendly status update">Status updated from ${esc(s.status)} to ${esc(next)}.</textarea></div>`,async f=>{await api(`/shipments/${s.id}/status`,{method:'PATCH',body:{status:f.get('status'),description:f.get('description')||null}});closeDrawer();showToast('Shipment status updated.');await viewShipment(s.id);},'Confirm transition');
  }
  async function openTrackingDrawer(s){
    const master=await loadMasterData(); const now=inputDate(new Date().toISOString());
    const savedLocations=master.locations.map(location=>`<option value="${location.id}" data-lat="${esc(location.latitude??'')}" data-lng="${esc(location.longitude??'')}">${esc(location.name)}${location.city?` · ${esc(location.city)}`:''}${location.country?`, ${esc(location.country)}`:''}${location.code?` · ${esc(location.code)}`:''}</option>`).join('');
    openDrawer('Add tracking event',`${s.shipment_number} · ${routeName(s)} · ${s.status}`,`<div class="notice"><span class="notice-icon">${icon('info')}</span><div>Record the real checkpoint reported by the carrier or operations team. You can search any place name; it does not need to exist in Admin Locations. Tracking is append-only and does not change shipment status.</div></div><div class="form-field"><label>Shipment status</label><input value="${esc(s.status)}" disabled></div><div class="form-field"><label>Event time · UTC <span class="req">*</span></label><input name="event_time" type="datetime-local" required value="${now}" max="${now}"></div><div class="form-field"><label>Checkpoint location · type any place</label><div style="display:flex;gap:8px;align-items:stretch"><input id="tracking-location-query" name="location_query" maxlength="180" placeholder="e.g. Tanjung Pinang, Kepulauan Riau" style="flex:1;min-width:0"><button class="btn btn-secondary" type="button" id="tracking-geocode-button">Find location</button></div><small>Search a port, city, island or checkpoint. Select the correct result to save its coordinates.</small><div id="tracking-geocode-results" style="margin-top:8px"></div><input type="hidden" name="location_name"><input type="hidden" name="location_address"><input type="hidden" name="location_country"><input type="hidden" name="location_region"><div id="tracking-geocode-selected" class="tiny muted" style="margin-top:6px">No free-text location selected.</div></div><div class="form-field"><label>Or choose an Admin saved location (optional)</label><select name="location_id"><option value="">No saved location selected</option>${savedLocations}</select><small>Use this when the checkpoint is already registered in Admin Locations.</small></div><div class="form-grid"><div class="form-field"><label>Latitude</label><input name="latitude" type="number" min="-90" max="90" step="any" placeholder="Filled after selecting a search result"></div><div class="form-field"><label>Longitude</label><input name="longitude" type="number" min="-180" max="180" step="any" placeholder="Filled after selecting a search result"></div></div><div class="form-field"><label>Description <span class="req">*</span></label><textarea name="description" required placeholder="e.g. Carrier reports that the vessel has reached Tanjung Pinang."></textarea></div>`,async f=>{
      const lat=String(f.get('latitude')||'').trim(),lng=String(f.get('longitude')||'').trim();
      const query=String(f.get('location_query')||'').trim();
      let locationName=String(f.get('location_name')||'').trim();
      const locationId=String(f.get('location_id')||'').trim();
      if((lat&&!lng)||(!lat&&lng))throw new Error('Latitude and longitude must be entered together.');
      if(query&&!locationName&&lat&&lng)locationName=query; // supports a manually verified coordinate pair
      if(query&&!locationName&&!locationId)throw new Error('Search for this checkpoint and select a result before saving.');
      if(locationName&&(!lat||!lng))throw new Error('Select a geocoding result so the checkpoint has valid coordinates.');
      if(locationName&&locationId)throw new Error('Use either a searched checkpoint or an Admin saved location, not both.');
      const body={event_time:localIso(f.get('event_time')),description:String(f.get('description')||'').trim(),location_id:locationId?Number(locationId):null,location_name:locationName||null,location_address:f.get('location_address')||null,location_country:f.get('location_country')||null,location_region:f.get('location_region')||null,latitude:lat?Number(lat):null,longitude:lng?Number(lng):null};
      await api(`/shipments/${s.id}/tracking-events`,{method:'POST',body});closeDrawer();showToast('Tracking checkpoint saved to shipment history.');await viewShipment(s.id);
    },'Save tracking event');

    const form=document.getElementById('drawer-form');
    const queryInput=document.getElementById('tracking-location-query');
    const searchButton=document.getElementById('tracking-geocode-button');
    const resultHost=document.getElementById('tracking-geocode-results');
    const selectedHost=document.getElementById('tracking-geocode-selected');
    const savedSelect=form?.elements.location_id;
    let searchResults=[];
    let lastSearchAt=0;
    queryInput?.addEventListener('input',()=>{
      form.elements.location_name.value='';form.elements.location_address.value='';form.elements.location_country.value='';form.elements.location_region.value='';
      if(savedSelect)savedSelect.value='';form.elements.latitude.value='';form.elements.longitude.value='';
      resultHost.innerHTML='';selectedHost.textContent='Search and select a location to fill its coordinates.';
    });
    savedSelect?.addEventListener('change',()=>{
      const option=savedSelect.selectedOptions[0];
      form.elements.location_name.value='';form.elements.location_address.value='';form.elements.location_country.value='';form.elements.location_region.value='';
      if(savedSelect.value){
        form.elements.latitude.value=option.dataset.lat||'';form.elements.longitude.value=option.dataset.lng||'';
        selectedHost.textContent='Saved Admin location selected. Its stored coordinates will be used.';
        queryInput.value='';resultHost.innerHTML='';
      }else{
        form.elements.latitude.value='';form.elements.longitude.value='';selectedHost.textContent='No saved location selected.';
      }
    });
    searchButton?.addEventListener('click',async()=>{
      const query=queryInput.value.trim();
      if(query.length<3){showToast('Type at least 3 characters to search for a checkpoint.','error');return;}
      if(Date.now()-lastSearchAt<1000){showToast('Please wait a moment before searching again.','error');return;}
      lastSearchAt=Date.now();searchButton.disabled=true;searchButton.textContent='Searching…';resultHost.innerHTML='<div class="tiny muted">Searching location suggestions…</div>';
      try{
        const response=await api(`/tracking/geocode/search${queryString({query})}`);searchResults=response.data||[];
        resultHost.innerHTML=searchResults.length?`<div class="form-field"><label>Choose the correct place</label><select id="tracking-geocode-select"><option value="">Select a result</option>${searchResults.map((item,index)=>`<option value="${index}">${esc(item.display_name)}</option>`).join('')}</select></div>`:'<div class="tiny muted">No location found. Try adding the province or country, or enter verified coordinates manually.</div>';
        document.getElementById('tracking-geocode-select')?.addEventListener('change',event=>{
          if(event.target.value==='')return;
          const result=searchResults[Number(event.target.value)];if(!result)return;
          const readableName=[result.city,result.region,result.country].filter((value,index,array)=>value&&array.indexOf(value)===index).join(', ')||result.display_name;
          form.elements.location_name.value=readableName;form.elements.location_address.value=result.address||result.display_name||'';
          form.elements.location_country.value=result.country||'';form.elements.location_region.value=result.region||'';
          form.elements.latitude.value=Number(result.latitude).toFixed(7);form.elements.longitude.value=Number(result.longitude).toFixed(7);
          if(savedSelect)savedSelect.value='';selectedHost.textContent=`Selected checkpoint: ${readableName} · ${Number(result.latitude).toFixed(5)}, ${Number(result.longitude).toFixed(5)}`;
        });
      }catch(error){resultHost.innerHTML=`<div class="error-banner">${esc(error.message)} You can retry the search later.</div>`;}
      finally{searchButton.disabled=false;searchButton.textContent='Find location';}
    });
  }
  function openEtaDrawer(s){
    const current=inputDate(s.current_eta||s.expected_arrival_at);
    openDrawer('Update ETA',`${s.shipment_number} · Original expected arrival stays unchanged`,`<div class="form-grid"><div class="form-field"><label>Expected arrival · original</label><input value="${dateFmt(s.expected_arrival_at,{time:true})}" disabled></div><div class="form-field"><label>Current ETA · saved</label><input value="${dateFmt(s.current_eta||s.expected_arrival_at,{time:true})}" disabled></div></div><div class="form-field"><label>New current ETA · UTC <span class="req">*</span></label><input name="current_eta" type="datetime-local" required value="${current}"></div><div class="form-field"><label>Reason for change</label><textarea name="reason" placeholder="Explain the revised schedule for customer visibility."></textarea></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>Delay severity is calculated from the new Current ETA against the original Expected Arrival. Exactly +24 hours remains MEDIUM. Updating ETA notifies the customer and adds an audit record.</div></div>`,async f=>{await api(`/shipments/${s.id}/eta`,{method:'PATCH',body:{current_eta:localIso(f.get('current_eta')),reason:f.get('reason')||null}});closeDrawer();showToast('Current ETA updated and customer notified.');await viewShipment(s.id);},'Update ETA');
  }
  function openExceptionDrawer(s){
    openDrawer('Add exception',`${s.shipment_number} · ${customerName(s)}`,`<div class="form-field"><label>Exception type <span class="req">*</span></label><select name="exception_type" required>${EXCEPTION_TYPES.map(t=>`<option value="${t}">${human(t)}</option>`).join('')}</select></div><div class="form-field"><label>Severity <span class="req">*</span></label><select name="severity" required><option>LOW</option><option selected>MEDIUM</option><option>HIGH</option></select></div><div class="form-field"><label>Title <span class="req">*</span></label><input name="title" required maxlength="150" placeholder="Short, customer-friendly title"></div><div class="form-field"><label>Description</label><textarea name="description" placeholder="Describe the operational disruption."></textarea></div><div class="form-field"><label>Detected at · UTC</label><input name="detected_at" type="datetime-local" value="${inputDate(new Date().toISOString())}" max="${inputDate(new Date().toISOString())}"></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>Delay does not automatically create an exception. Exception severity is selected independently from ETA delay severity. New exceptions begin as OPEN.</div></div>`,async f=>{await api(`/shipments/${s.id}/exceptions`,{method:'POST',body:{exception_type:f.get('exception_type'),severity:f.get('severity'),title:f.get('title').trim(),description:f.get('description')||null,detected_at:f.get('detected_at')?localIso(f.get('detected_at')):null}});closeDrawer();showToast('Exception created and customer notified.');await viewShipment(s.id);},'Create exception');
  }
  async function manageException(id,shipment=state.selectedShipment){
    let ex=shipment?.exceptions?.find(x=>String(x.id)===String(id));
    if(!ex){const all=await loadAllExceptions();ex=all.find(x=>String(x.id)===String(id));}
    if(!ex){showToast('Exception record was not found.','error');return;}
    const next=ex.status==='OPEN'?'INVESTIGATING':ex.status==='INVESTIGATING'?'RESOLVED':null;
    if(!next){showToast('This exception is already resolved.');return;}
    openDrawer('Manage exception',`${ex.exception_type} · ${ex.severity} · ${ex.status}`,`<div class="info-list" style="margin-bottom:14px"><div class="info-row"><span>Shipment</span><strong>${esc(ex.shipment?.shipment_number||shipment?.shipment_number||'Shipment')}</strong></div><div class="info-row"><span>Type</span><strong>${esc(human(ex.exception_type))}</strong></div><div class="info-row"><span>Severity</span><strong>${esc(ex.severity)}</strong></div></div><div class="form-field"><label>New status <span class="req">*</span></label><input value="${next}" disabled><input type="hidden" name="status" value="${next}"></div><div class="form-field"><label>${next==='RESOLVED'?'Resolution notes *':'Investigation notes'}</label><textarea name="resolution_notes" ${next==='RESOLVED'?'required':''} placeholder="${next==='RESOLVED'?'Describe the confirmed resolution.':'Add investigation or recovery notes.'}">${esc(ex.resolution_notes||'')}</textarea><small>Resolution notes are required when resolving an exception.</small></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>Allowed flow: OPEN → INVESTIGATING → RESOLVED. The customer receives an update when the status changes.</div></div>`,async f=>{await api(`/exceptions/${ex.id}/status`,{method:'PATCH',body:{status:f.get('status'),resolution_notes:f.get('resolution_notes')||null}});closeDrawer();showToast('Exception status updated and customer notified.');if(shipment?.id)await viewShipment(shipment.id);else await renderPage();},next==='RESOLVED'?'Resolve exception':'Start investigation');
  }

  async function renderUsers(host){
    const filter=state.filters.users||{};
    const response=await api(`/users${queryString({search:filter.search||'',role:filter.role||'',active:filter.active,per_page:20,page:state.currentPage})}`);const {items,meta}=paginator(response);
    const active=items.filter(u=>u.is_active).length;const roleCount=new Set(items.map(u=>u.role)).size;
    host.innerHTML=`${heading('Administration','Users','Manage workspace access and keep responsibilities clear.',actionBtn('Add user','add-user','plus'))}
      <div class="stats-grid customer-stats" style="margin-bottom:14px">${statCard('Workspace users',meta.total,'All registered accounts','users')}${statCard('Active accounts',active,'On this result page','check')}${statCard('Roles represented',roleCount,'Admin, Operator and Customer','profile')}${statCard('Current page',meta.current_page,`of ${meta.last_page} pages`,'file')}</div>
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Directory</h3><p class="panel-subtitle">${meta.total} users · least-privilege access by role</p></div></div>
      <form id="user-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="search" placeholder="Search name or email" value="${esc(filter.search||'')}"></div><select class="control" name="role"><option value="">All roles</option><option value="admin" ${filter.role==='admin'?'selected':''}>Admin</option><option value="operator" ${filter.role==='operator'?'selected':''}>Operator</option><option value="customer" ${filter.role==='customer'?'selected':''}>Customer</option></select><select class="control" name="active"><option value="">All statuses</option><option value="1" ${filter.active==='1'?'selected':''}>Active</option><option value="0" ${filter.active==='0'?'selected':''}>Inactive</option></select><button class="btn btn-secondary btn-sm" type="submit">${icon('filter')} Filter</button><button class="btn btn-quiet btn-sm" type="button" id="clear-user-filters">Clear</button></form>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Name / email</th><th>Role</th><th>Status</th><th>User since</th><th>Action</th></tr></thead><tbody>${items.map(u=>`<tr><td><div style="display:flex;gap:9px;align-items:center"><span class="avatar">${esc(initial(u.name))}</span><div><div class="strong">${esc(u.name)}</div><div class="cell-secondary">${esc(u.email)}</div></div></div></td><td>${roleBadge(u.role)}</td><td>${u.is_active?'<span class="severity-badge severity-on_time">Active</span>':'<span class="state-badge state-open">Inactive</span>'}</td><td>${dateFmt(u.created_at,{time:false,zone:false})}</td><td><div class="table-actions"><button class="btn btn-secondary btn-sm" data-action="edit-user" data-id="${u.id}">Edit user</button><button class="btn ${u.is_active?'btn-danger':'btn-quiet'} btn-sm" data-action="toggle-user" data-id="${u.id}" ${Number(u.id)===Number(state.user.id)?'disabled':''}>${u.is_active?'Disable':'Enable'}</button></div></td></tr>`).join('')||tableEmpty('No users found.')}</tbody></table></div>${paginatorHtml(meta,'users-page')}</section>`;
    document.getElementById('user-filter-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.filters.users={search:f.get('search'),role:f.get('role'),active:f.get('active')};state.currentPage=1;await renderPage();});
    document.getElementById('clear-user-filters').addEventListener('click',async()=>{state.filters.users={};state.currentPage=1;await renderPage();});
    host.querySelector('[data-action="add-user"]')?.addEventListener('click',()=>openUserDrawer());
    host.querySelectorAll('[data-action="edit-user"]').forEach(b=>b.addEventListener('click',()=>openUserDrawer(items.find(u=>String(u.id)===b.dataset.id))));
    host.querySelectorAll('[data-action="toggle-user"]').forEach(b=>b.addEventListener('click',()=>toggleUser(b.dataset.id)));
    host.querySelectorAll('[data-action="users-page"]').forEach(b=>b.addEventListener('click',async()=>{state.currentPage=Number(b.dataset.page);await renderPage();}));
  }
  function openUserDrawer(user=null){
    openDrawer(user?'Edit user':'Add user',user?'Update account details and role-based access.':'Create an account for a CargoTrace workspace member.',`<div class="form-field"><label>Full name <span class="req">*</span></label><input name="name" required value="${esc(user?.name||'')}" placeholder="Full name"></div><div class="form-field"><label>Email address <span class="req">*</span></label><input name="email" type="email" required value="${esc(user?.email||'')}" placeholder="name@company.com"></div><div class="form-field"><label>Role <span class="req">*</span></label><select name="role" required><option value="admin" ${user?.role==='admin'?'selected':''}>ADMIN</option><option value="operator" ${user?.role==='operator'?'selected':''}>OPERATOR</option><option value="customer" ${(!user||user?.role==='customer')?'selected':''}>CUSTOMER</option></select></div><div class="form-field"><label>${user?'New password':'Temporary password'} ${user?'':'*'}</label><input name="password" type="password" minlength="8" ${user?'':'required'} placeholder="At least 8 characters"><small>${user?'Leave blank to keep the current password.':'Share this temporary password securely.'}</small></div><div class="form-field"><label>Account status</label><select name="is_active"><option value="1" ${user?.is_active===false?'':'selected'}>Active</option><option value="0" ${user?.is_active===false?'selected':''}>Inactive</option></select></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>Only CUSTOMER accounts are scoped to their own shipments. Operators manage operational records. Administrators have global oversight; audit logs are read-only.</div></div>`,async f=>{const body={name:f.get('name').trim(),email:f.get('email').trim(),role:f.get('role'),is_active:f.get('is_active')==='1'};if(f.get('password'))body.password=f.get('password');await api(user?`/users/${user.id}`:'/users',{method:user?'PATCH':'POST',body});closeDrawer();showToast(user?'User account updated.':'User account created.');await renderPage();},user?'Save changes':'Create user');
  }
  async function toggleUser(id){
    const user=state.pageData?.users?.find(x=>String(x.id)===String(id));
    if(!confirm('Change this account active status?'))return;
    try{const result=await api(`/users/${id}/toggle-active`,{method:'PATCH'});showToast(`Account ${result.data.is_active?'enabled':'disabled'}.`);await renderPage();}catch(err){showToast(err.message,'error');}
  }
  async function renderCarriers(host){
    const filter=state.filters.carriers||{};const response=await api(`/carriers${queryString({search:filter.search||'',transport_mode:filter.transport_mode||'',per_page:20,page:state.currentPage})}`);const {items,meta}=paginator(response);
    host.innerHTML=`${heading('Administration','Carriers','Maintain carrier records and operational contact information.',actionBtn('Add carrier','add-carrier','plus'))}<div class="stats-grid customer-stats" style="margin-bottom:14px">${statCard('Active carriers',items.filter(c=>c.is_active).length,'On this result page','carriers')}${statCard('Portfolio volume',items.reduce((sum,c)=>sum+Number(c.shipments_count||0),0),'Across listed carriers','shipments')}${statCard('Transport modes',new Set(items.map(c=>c.transport_mode).filter(Boolean)).size,'Ocean, road or other modes','map')}${statCard('Carrier records',meta.total,'Master data records','file')}</div>
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Carrier directory</h3><p class="panel-subtitle">Master data · ${meta.total} records</p></div></div><form id="carrier-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="search" value="${esc(filter.search||'')}" placeholder="Search carrier name or code"></div><select class="control" name="transport_mode"><option value="">All modes</option>${['Ocean','Road','Air','Rail','Multimodal'].map(m=>`<option ${filter.transport_mode===m?'selected':''}>${m}</option>`).join('')}</select><button class="btn btn-secondary btn-sm" type="submit">${icon('filter')} Filter</button><button class="btn btn-quiet btn-sm" type="button" id="clear-carrier-filter">Clear</button></form>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Carrier / code</th><th>Mode</th><th>Operations contact</th><th>Shipments</th><th>Phone / email</th><th>Status</th><th>Action</th></tr></thead><tbody>${items.map(c=>`<tr><td><div class="strong">${esc(c.name)}</div><div class="cell-secondary">${esc(c.code)}</div></td><td>${esc(c.transport_mode||'—')}</td><td>${esc(c.contact_name||'—')}</td><td>${fmtNumber(c.shipments_count||0)}</td><td><div>${esc(c.support_phone||'—')}</div><div class="cell-secondary">${esc(c.support_email||'')}</div></td><td>${c.is_active?'<span class="severity-badge severity-on_time">Active</span>':'<span class="state-badge state-open">Inactive</span>'}</td><td><button class="btn btn-secondary btn-sm" data-action="edit-carrier" data-id="${c.id}">Edit carrier</button></td></tr>`).join('')||tableEmpty('No carriers found.')}</tbody></table></div>${paginatorHtml(meta,'carriers-page')}</section>`;
    document.getElementById('carrier-filter-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.filters.carriers={search:f.get('search'),transport_mode:f.get('transport_mode')};state.currentPage=1;await renderPage();});
    document.getElementById('clear-carrier-filter').addEventListener('click',async()=>{state.filters.carriers={};state.currentPage=1;await renderPage();});
    host.querySelector('[data-action="add-carrier"]')?.addEventListener('click',()=>openCarrierDrawer());
    host.querySelectorAll('[data-action="edit-carrier"]').forEach(b=>b.addEventListener('click',()=>openCarrierDrawer(items.find(c=>String(c.id)===b.dataset.id))));
    host.querySelectorAll('[data-action="carriers-page"]').forEach(b=>b.addEventListener('click',async()=>{state.currentPage=Number(b.dataset.page);await renderPage();}));
  }
  function openCarrierDrawer(carrier=null){
    openDrawer(carrier?'Edit carrier':'Add carrier',carrier?'Update carrier contact information and booking availability.':'Create a carrier record for shipment booking.',`<div class="form-field"><label>Carrier name <span class="req">*</span></label><input name="name" required value="${esc(carrier?.name||'')}" placeholder="e.g. Maersk"></div><div class="form-grid"><div class="form-field"><label>Carrier code <span class="req">*</span></label><input name="code" required value="${esc(carrier?.code||'')}" placeholder="e.g. MAEU"></div><div class="form-field"><label>Transport mode</label><select name="transport_mode"><option value="">Select mode</option>${['Ocean','Road','Air','Rail','Multimodal'].map(x=>`<option ${carrier?.transport_mode===x?'selected':''}>${x}</option>`).join('')}</select></div></div><div class="form-field"><label>Contact name</label><input name="contact_name" value="${esc(carrier?.contact_name||'')}" placeholder="Operations contact"></div><div class="form-field"><label>Contact email</label><input name="support_email" type="email" value="${esc(carrier?.support_email||'')}" placeholder="ops@carrier.com"></div><div class="form-field"><label>Phone number</label><input name="support_phone" value="${esc(carrier?.support_phone||'')}" placeholder="+1 555 0100"></div><div class="form-field"><label>Website</label><input name="website" type="url" value="${esc(carrier?.website||'')}" placeholder="https://"></div><div class="form-field"><label>Status</label><select name="is_active"><option value="1" ${carrier?.is_active===false?'':'selected'}>Active</option><option value="0" ${carrier?.is_active===false?'selected':''}>Inactive</option></select></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>Active carriers become available in the Create Shipment carrier selector. Carriers referenced by shipments cannot be deleted; deactivate them instead.</div></div>`,async f=>{const body={name:f.get('name').trim(),code:f.get('code').trim().toUpperCase(),contact_name:f.get('contact_name')||null,transport_mode:f.get('transport_mode')||null,support_email:f.get('support_email')||null,support_phone:f.get('support_phone')||null,website:f.get('website')||null,is_active:f.get('is_active')==='1'};await api(carrier?`/carriers/${carrier.id}`:'/carriers',{method:carrier?'PATCH':'POST',body});closeDrawer();showToast(carrier?'Carrier updated.':'Carrier created.');await renderPage();},carrier?'Save changes':'Create carrier');
  }
  async function renderLocations(host){
    const filter=state.filters.locations||{};const response=await api(`/locations${queryString({search:filter.search||'',type:filter.type||'',country:filter.country||'',per_page:20,page:state.currentPage})}`);const {items,meta}=paginator(response);
    host.innerHTML=`${heading('Administration','Locations','Standardized ports, terminals and warehouses across your network.',actionBtn('Add location','add-location','plus'))}<div class="stats-grid customer-stats" style="margin-bottom:14px">${statCard('Locations',meta.total,'Master data records','locations')}${statCard('Countries',new Set(items.map(l=>l.country).filter(Boolean)).size,'On this result page','map')}${statCard('With coordinates',items.filter(l=>l.latitude!==null&&l.longitude!==null).length,'Saved decimal degree coordinates','map')}${statCard('Location types',new Set(items.map(l=>l.type).filter(Boolean)).size,'Ports and facilities','box')}</div>
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Location directory</h3><p class="panel-subtitle">${meta.total} records · coordinates in decimal degrees</p></div></div><form id="location-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="search" value="${esc(filter.search||'')}" placeholder="Search city, country or UN/LOCODE"></div><select class="control" name="type"><option value="">All types</option>${['PORT','WAREHOUSE','TERMINAL','AIRPORT','OTHER'].map(t=>`<option ${filter.type===t?'selected':''}>${t}</option>`).join('')}</select><input class="control" style="max-width:150px" name="country" value="${esc(filter.country||'')}" placeholder="Country"><button class="btn btn-secondary btn-sm" type="submit">${icon('filter')} Filter</button><button class="btn btn-quiet btn-sm" id="clear-location-filter" type="button">Clear</button></form>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Location / code</th><th>Country</th><th>Type</th><th>Coordinates</th><th>Timezone</th><th>Action</th></tr></thead><tbody>${items.map(l=>`<tr><td><div class="strong">${esc(l.name)}</div><div class="cell-secondary">${esc(l.code||'No code')} · ${esc(l.city||'')}</div></td><td>${esc(l.country)}</td><td>${esc(l.type||'—')}</td><td class="cell-nowrap">${l.latitude!==null&&l.longitude!==null?`${Number(l.latitude).toFixed(4)}, ${Number(l.longitude).toFixed(4)}`:'<span class="muted">Missing</span>'}</td><td>${esc(l.timezone||'—')}</td><td><button class="btn btn-secondary btn-sm" data-action="edit-location" data-id="${l.id}">Edit location</button></td></tr>`).join('')||tableEmpty('No locations found.')}</tbody></table></div>${paginatorHtml(meta,'locations-page')}</section>`;
    document.getElementById('location-filter-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.filters.locations={search:f.get('search'),type:f.get('type'),country:f.get('country')};state.currentPage=1;await renderPage();});
    document.getElementById('clear-location-filter').addEventListener('click',async()=>{state.filters.locations={};state.currentPage=1;await renderPage();});
    host.querySelector('[data-action="add-location"]')?.addEventListener('click',()=>openLocationDrawer());
    host.querySelectorAll('[data-action="edit-location"]').forEach(b=>b.addEventListener('click',()=>openLocationDrawer(items.find(l=>String(l.id)===b.dataset.id))));
    host.querySelectorAll('[data-action="locations-page"]').forEach(b=>b.addEventListener('click',async()=>{state.currentPage=Number(b.dataset.page);await renderPage();}));
  }
  function openLocationDrawer(location=null){
    openDrawer(location?'Edit location':'Add location',location?'Keep routing and tracking coordinates accurate.':'Add a standardized port, terminal or warehouse.',`<div class="form-field"><label>Location name <span class="req">*</span></label><input name="name" required value="${esc(location?.name||'')}" placeholder="e.g. Rotterdam"></div><div class="form-grid"><div class="form-field"><label>UN/LOCODE</label><input name="code" value="${esc(location?.code||'')}" placeholder="NLRTM"></div><div class="form-field"><label>Type <span class="req">*</span></label><select name="type" required>${['PORT','WAREHOUSE','TERMINAL','AIRPORT','OTHER'].map(t=>`<option ${location?.type===t?'selected':''}>${t}</option>`).join('')}</select></div></div><div class="form-field"><label>Address</label><input name="address" value="${esc(location?.address||'')}" placeholder="Street, terminal or facility"></div><div class="form-grid"><div class="form-field"><label>Country <span class="req">*</span></label><select name="country" required><option value="">Choose country</option>${COUNTRY_OPTIONS.map(([code,name])=>`<option value="${esc(name)}" data-country-code="${code}" ${location?.country_code===code||(!location?.country_code&&location?.country===name)?'selected':''}>${esc(name)}</option>`).join('')}</select></div><div class="form-field"><label>Country code · ISO 3166-1</label><input name="country_code" maxlength="2" readonly value="${esc(location?.country_code||'')}" placeholder="Auto from country"></div><div class="form-field"><label>City</label><input name="city" value="${esc(location?.city||'')}" placeholder="City"></div><div class="form-field"><label>Region / state</label><input name="region" value="${esc(location?.region||'')}" placeholder="Region"></div></div><div class="form-field"><label>Timezone</label><input name="timezone" value="${esc(location?.timezone||'')}" placeholder="Europe/Amsterdam"></div><div class="form-field"><label>Find coordinates</label><div style="display:flex;gap:7px"><input id="geocode-query" style="flex:1" placeholder="City, country and address"><button type="button" class="btn btn-secondary btn-sm" id="geocode-button">Find coordinates</button></div><small>Geocoding uses OpenStreetMap Nominatim. Review returned coordinates before saving.</small><div id="geocode-results"></div></div><div class="form-grid"><div class="form-field"><label>Latitude</label><input name="latitude" type="number" min="-90" max="90" step="any" value="${esc(location?.latitude??'')}" placeholder="-90 to 90"></div><div class="form-field"><label>Longitude</label><input name="longitude" type="number" min="-180" max="180" step="any" value="${esc(location?.longitude??'')}" placeholder="-180 to 180"></div></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>Coordinates are required for map plotting but may be entered manually if geocoding is unavailable. Do not use assumed or live GPS locations.</div></div>`,async f=>{const lat=f.get('latitude'),lng=f.get('longitude');if((lat&&!lng)||(!lat&&lng))throw new Error('Latitude and longitude must be entered together.');const body={name:f.get('name').trim(),code:f.get('code')||null,type:f.get('type'),address:f.get('address')||null,country:f.get('country').trim(),country_code:f.get('country_code')?f.get('country_code').toUpperCase():null,city:f.get('city')||null,region:f.get('region')||null,timezone:f.get('timezone')||null,latitude:lat?Number(lat):null,longitude:lng?Number(lng):null};await api(location?`/locations/${location.id}`:'/locations',{method:location?'PATCH':'POST',body});closeDrawer();showToast(location?'Location updated.':'Location created.');await renderPage();},location?'Save changes':'Create location');
    const locationForm=document.querySelector('#drawer-form');
    locationForm?.elements.country?.addEventListener('change',e=>{const option=e.target.selectedOptions[0];locationForm.elements.country_code.value=option?.dataset.countryCode||'';});
    document.getElementById('geocode-button')?.addEventListener('click',async()=>{const q=document.getElementById('geocode-query').value.trim();if(q.length<3){showToast('Enter at least 3 characters for geocoding.','error');return;}const button=document.getElementById('geocode-button');button.disabled=true;button.textContent='Finding…';try{const res=await api(`/locations/geocode/search${queryString({query:q})}`);const results=res.data||[];const host=document.getElementById('geocode-results');host.innerHTML=results.length?`<div class="form-field" style="margin-top:8px"><label>Choose a result</label><select id="geocode-select"><option value="">Select result</option>${results.map((r,i)=>`<option value="${i}">${esc(r.display_name)}</option>`).join('')}</select></div>`:'<div class="muted tiny" style="margin-top:7px">No matching coordinates found.</div>';document.getElementById('geocode-select')?.addEventListener('change',async e=>{const r=results[Number(e.target.value)];if(!r)return;const form=document.querySelector('#drawer-form');form.elements.latitude.value=r.latitude;form.elements.longitude.value=r.longitude;if(r.country_code){const countryOption=[...form.elements.country.options].find(option=>option.dataset.countryCode===r.country_code.toUpperCase());if(countryOption)form.elements.country.value=countryOption.value;form.elements.country_code.value=r.country_code.toUpperCase();}if(r.city)form.elements.city.value=r.city;if(r.region)form.elements.region.value=r.region;if(r.address)form.elements.address.value=r.address;const resultHost=document.getElementById('geocode-results');if(r.country_code&&r.city){resultHost.insertAdjacentHTML('beforeend','<div class="tiny muted" style="margin-top:8px">Checking the official UNECE UN/LOCODE directory…</div>');try{const codes=await api(`/locations/unlocode/search${queryString({country_code:r.country_code,city:r.city})}`);const choices=codes.data||[];resultHost.innerHTML+=choices.length?`<div class="form-field" style="margin-top:8px"><label>Official UN/LOCODE suggestion · confirm before saving</label><select id="unlocode-select"><option value="">Select official code</option>${choices.map((c,i)=>`<option value="${i}">${esc(c.code)} · ${esc(c.name)}</option>`).join('')}</select></div>`:`<div class="tiny muted" style="margin-top:8px">No official UN/LOCODE match returned. Code is left blank; do not guess it.</div>`;document.getElementById('unlocode-select')?.addEventListener('change',ev=>{const c=choices[Number(ev.target.value)];if(c)form.elements.code.value=c.code;});}catch(_){resultHost.innerHTML+='<div class="tiny muted" style="margin-top:8px">UN/LOCODE lookup unavailable. Verify the code manually before saving.</div>';}}});}catch(err){document.getElementById('geocode-results').innerHTML=`<div class="error-banner">${esc(err.message)} Enter coordinates manually.</div>`;}finally{button.disabled=false;button.textContent='Find coordinates';}});
  }

  async function renderAudit(host){
    const filter=state.filters.audit||{};const response=await api(`/audit-logs${queryString({action:filter.action||'',entity_type:filter.entity_type||'',date_from:filter.date_from||'',date_to:filter.date_to||'',per_page:30,page:state.currentPage})}`);const {items,meta}=paginator(response);
    host.innerHTML=`${heading('Administration','Audit logs','A read-only history of access, master-data and shipment changes.',`<span class="tiny muted">${meta.total} immutable records</span>`)}<div class="notice"><span class="notice-icon">${icon('info')}</span><div><strong>Read-only audit trail</strong><br>Records cannot be edited or deleted. Timestamps, actors and field changes are retained for accountability.</div></div><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Activity history</h3><p class="panel-subtitle">All timestamps are UTC · newest activity first</p></div></div><form id="audit-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="action" value="${esc(filter.action||'')}" placeholder="Search exact action name"></div><select class="control" name="entity_type"><option value="">All entities</option>${['Shipment','ShipmentException','Carrier','Location','User'].map(x=>`<option ${filter.entity_type===x?'selected':''}>${x}</option>`).join('')}</select><input class="control" name="date_from" type="date" value="${esc(filter.date_from||'')}" aria-label="From date"><input class="control" name="date_to" type="date" value="${esc(filter.date_to||'')}" aria-label="To date"><button class="btn btn-secondary btn-sm" type="submit">${icon('filter')} Filter</button><button class="btn btn-quiet btn-sm" type="button" id="clear-audit-filter">Clear</button></form><div class="table-wrap"><table class="data-table"><thead><tr><th>Timestamp · UTC</th><th>Actor</th><th>Action</th><th>Entity</th><th>Change summary</th></tr></thead><tbody>${items.map(a=>`<tr><td class="cell-nowrap">${dateFmt(a.created_at,{time:true})}</td><td><div class="strong">${esc(a.user?.name||'System')}</div><div class="cell-secondary">${esc(a.user?.email||'')}</div></td><td><span class="role-badge role-operator">${esc(a.action)}</span></td><td>${esc(a.entity_type)}${a.entity_id?`<div class="cell-secondary">#${a.entity_id}</div>`:''}</td><td>${esc(a.description||'—')}</td></tr>`).join('')||tableEmpty('No audit records found.')}</tbody></table></div>${paginatorHtml(meta,'audit-page')}<div class="notice" style="margin:14px 0 0"><span class="notice-icon">${icon('check')}</span><div>Immutable activity history · stored by the backend · no edit or delete actions are available.</div></div></section>`;
    document.getElementById('audit-filter-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.filters.audit={action:f.get('action'),entity_type:f.get('entity_type'),date_from:f.get('date_from'),date_to:f.get('date_to')};state.currentPage=1;await renderPage();});
    document.getElementById('clear-audit-filter').addEventListener('click',async()=>{state.filters.audit={};state.currentPage=1;await renderPage();});
    host.querySelectorAll('[data-action="audit-page"]').forEach(b=>b.addEventListener('click',async()=>{state.currentPage=Number(b.dataset.page);await renderPage();}));
  }
  async function renderTracking(host){
    const response=await api(`/shipments${queryString({search:state.filters.tracking||'',per_page:30,page:state.currentPage})}`);const {items,meta}=paginator(response);
    host.innerHTML=`${heading('Operations','Tracking','Record manual checkpoints and review the saved shipment journey.',`<button class="btn btn-secondary" data-nav="shipments">View shipments ${icon('arrow')}</button>`)}<div class="notice"><span class="notice-icon">${icon('info')}</span><div><strong>Recorded checkpoints only</strong><br>Tracking events are append-only historical records. No physical live GPS or direct carrier integration is used.</div></div><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Shipment tracking workspace</h3><p class="panel-subtitle">Select a shipment to inspect its history or add a checkpoint.</p></div></div><form id="tracking-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input name="search" class="control" placeholder="Search shipment number or cargo" value="${esc(state.filters.tracking||'')}"></div><button class="btn btn-secondary btn-sm" type="submit">${icon('search')} Search</button></form><div class="table-wrap"><table class="data-table"><thead><tr><th>Shipment</th><th>Customer / route</th><th>Current status</th><th>Last checkpoint</th><th>Current ETA</th><th>Action</th></tr></thead><tbody>${items.map(s=>{const e=s.latest_tracking_event;return `<tr><td><button class="btn-link cell-primary" data-action="view-shipment" data-id="${s.id}">${esc(s.shipment_number)}</button><div class="cell-secondary">${esc(carrierName(s))}</div></td><td><span class="strong">${esc(customerName(s))}</span><div class="cell-secondary">${esc(routeName(s))}</div></td><td>${statusBadge(s.status)}</td><td>${esc(e?.metadata?.location_name||e?.location?.name||e?.location?.city||'Not recorded')}<div class="cell-secondary">${e?.event_time?dateFmt(e.event_time,{time:true}):'No event yet'}</div></td><td>${dateFmt(s.current_eta||s.expected_arrival_at,{time:true})}</td><td><div class="table-actions"><button class="btn btn-secondary btn-sm" data-action="add-tracking-list" data-id="${s.id}">Add event</button><button class="btn-link" data-action="view-shipment" data-id="${s.id}">View →</button></div></td></tr>`}).join('')||tableEmpty('No shipments available.')}</tbody></table></div>${paginatorHtml(meta,'tracking-page')}</section>`;
    document.getElementById('tracking-filter-form').addEventListener('submit',async e=>{e.preventDefault();state.filters.tracking=new FormData(e.currentTarget).get('search');state.currentPage=1;await renderPage();});
    host.querySelectorAll('[data-action="add-tracking-list"]').forEach(b=>b.addEventListener('click',async()=>{try{const res=await api(`/shipments/${b.dataset.id}`);await openTrackingDrawer(res.data);}catch(err){showToast(err.message,'error');}}));
    host.querySelectorAll('[data-action="tracking-page"]').forEach(b=>b.addEventListener('click',async()=>{state.currentPage=Number(b.dataset.page);await renderPage();}));bindCommonActions(host);
  }
  async function loadAllExceptions(){
    const response=await api('/shipments?per_page=100');const shipments=response.data||[];
    const nested=await Promise.all(shipments.map(async shipment=>{try{const res=await api(`/shipments/${shipment.id}/exceptions`);return (res.data||[]).map(ex=>({...ex,shipment:{id:shipment.id,shipment_number:shipment.shipment_number,customer:shipment.customer,customer_id:shipment.customer_id,origin:shipment.origin,destination:shipment.destination}}));}catch{return [];}}));
    return nested.flat().sort((a,b)=>new Date(b.detected_at)-new Date(a.detected_at));
  }
  async function renderExceptions(host){
    const items=await loadAllExceptions();const filter=state.filters.exceptions||{};
    const filtered=items.filter(ex=>(!filter.status||ex.status===filter.status)&&(!filter.unresolved||ex.status!=='RESOLVED')&&(!filter.severity||ex.severity===filter.severity)&&(!filter.search||`${ex.id} ${ex.shipment?.shipment_number||''} ${ex.title||''} ${ex.exception_type}`.toLowerCase().includes(filter.search.toLowerCase())));
    const counts={OPEN:items.filter(x=>x.status==='OPEN').length,INVESTIGATING:items.filter(x=>x.status==='INVESTIGATING').length,RESOLVED:items.filter(x=>x.status==='RESOLVED').length};
    host.innerHTML=`${heading('Operations','Exceptions','Triage disruptions, coordinate a response and keep customers informed.',actionBtn('Add exception','create-exception-from-list','plus'))}<div class="exception-summary" style="margin-bottom:14px"><div class="exception-stat"><strong>${counts.OPEN}</strong><span>Open · awaiting investigation</span></div><div class="exception-stat"><strong>${counts.INVESTIGATING}</strong><span>Investigating · response in progress</span></div><div class="exception-stat"><strong>${counts.RESOLVED}</strong><span>Resolved · history retained</span></div></div><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Exception workspace</h3><p class="panel-subtitle">${items.length} total exceptions across the shipment portfolio</p></div></div><div class="toolbar"><button class="btn btn-quiet btn-sm" data-ex-tab="">All exceptions (${items.length})</button><button class="btn btn-secondary btn-sm" data-ex-tab="unresolved">Unresolved (${counts.OPEN+counts.INVESTIGATING})</button><button class="btn btn-secondary btn-sm" data-ex-tab="RESOLVED">Resolved (${counts.RESOLVED})</button></div><form id="exception-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="search" value="${esc(filter.search||'')}" placeholder="Search exception or shipment ID"></div><select class="control" name="severity"><option value="">All severities</option>${['LOW','MEDIUM','HIGH'].map(x=>`<option ${filter.severity===x?'selected':''}>${x}</option>`).join('')}</select><select class="control" name="status"><option value="">All statuses</option>${['OPEN','INVESTIGATING','RESOLVED'].map(x=>`<option ${filter.status===x?'selected':''}>${x}</option>`).join('')}</select><button class="btn btn-secondary btn-sm" type="submit">Filter</button><button class="btn btn-quiet btn-sm" type="button" id="clear-ex-filter">Clear</button></form><div class="table-wrap"><table class="data-table"><thead><tr><th>Exception / shipment</th><th>Type</th><th>Severity</th><th>Status</th><th>Owner</th><th>Updated</th><th>Action</th></tr></thead><tbody>${filtered.map(ex=>`<tr><td><div class="strong">EX-${String(ex.id).padStart(3,'0')}</div><div class="cell-secondary"><button class="btn-link" data-action="view-shipment" data-id="${ex.shipment?.id}">${esc(ex.shipment?.shipment_number||'Shipment')}</button> · ${esc(ex.shipment?.customer?.name||'')}</div></td><td>${esc(human(ex.exception_type))}</td><td>${severityBadge(ex.severity)}</td><td>${exceptionState(ex.status)}</td><td>${esc(ex.reporter?.name||'—')}</td><td>${dateFmt(ex.updated_at||ex.detected_at,{time:true})}</td><td>${ex.status!=='RESOLVED'?`<button class="btn btn-secondary btn-sm" data-action="manage-exception-list" data-id="${ex.id}">Manage</button>`:'<span class="tiny muted">Closed</span>'}</td></tr>`).join('')||tableEmpty('No exceptions match your filters.')}</tbody></table></div><div class="notice" style="margin:13px 0 0"><span class="notice-icon">${icon('info')}</span><div>Exception handling flow: OPEN → INVESTIGATING → RESOLVED. Severity is selected independently from ETA delay. Resolve only when recovery is confirmed.</div></div></section>`;
    document.getElementById('exception-filter-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.filters.exceptions={search:f.get('search'),severity:f.get('severity'),status:f.get('status')};await renderPage();});
    document.getElementById('clear-ex-filter').addEventListener('click',async()=>{state.filters.exceptions={};await renderPage();});
    host.querySelectorAll('[data-ex-tab]').forEach(b=>b.addEventListener('click',async()=>{const v=b.dataset.exTab;state.filters.exceptions={...(state.filters.exceptions||{}),status:v==='unresolved'?'':v==='RESOLVED'?'RESOLVED':'',search:state.filters.exceptions?.search||'',severity:state.filters.exceptions?.severity||''};state.filters.exceptions.unresolved=v==='unresolved';await renderPage();if(v==='unresolved'){document.querySelector('#exception-filter-form [name="status"]').value='';document.querySelectorAll('#exception-filter-form option[value="OPEN"],#exception-filter-form option[value="INVESTIGATING"]').forEach(o=>o.disabled=false);}}));
    host.querySelector('[data-action="create-exception-from-list"]')?.addEventListener('click',async()=>{try{const res=await api('/shipments?per_page=100');const s=res.data?.[0];if(!s){showToast('Create a shipment before adding an exception.','error');return;}const full=await api(`/shipments/${s.id}`);openExceptionDrawer(full.data);}catch(err){showToast(err.message,'error');}});
    host.querySelectorAll('[data-action="manage-exception-list"]').forEach(b=>b.addEventListener('click',()=>manageException(b.dataset.id,null)));
    bindCommonActions(host);
  }
  async function renderNotifications(host){
    const filter=state.filters.notifications||{};const response=await api(`/notifications${queryString({unread:filter.unread?'1':'',per_page:30,page:state.currentPage})}`);const {items,meta}=paginator(response);const unread=items.filter(n=>!n.read_at).length;
    host.innerHTML=`${heading(state.user.role==='customer'?'Customer portal':'Operations','Notifications','Important updates for your account and booking activity.',`<button class="btn btn-secondary btn-sm" data-action="mark-all-read">Mark all as read</button>`)}<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Shipment updates</h3><p class="panel-subtitle">${meta.total} notifications · all timestamps UTC</p></div><span class="tiny muted">${state.notificationsUnread} unread</span></div><div class="toolbar"><button class="btn btn-quiet btn-sm" data-notif-tab="all">All updates</button><button class="btn btn-secondary btn-sm" data-notif-tab="unread">Unread</button></div>${items.length?items.map(n=>`<div class="notification-item"><div class="notification-icon">${icon('bell')}</div><div class="notification-main"><strong>${esc(n.title)}</strong><div class="cell-secondary">${n.shipment?.shipment_number?`${esc(n.shipment.shipment_number)} · `:''}${dateFmt(n.created_at,{time:true})}</div><p>${esc(n.message)}</p><div style="display:flex;gap:12px;align-items:center;margin-top:8px">${!n.read_at?`<button class="btn-link" data-action="mark-notification" data-id="${n.id}">Mark as read</button>`:'<span class="tiny muted">Read</span>'}${n.shipment_id?`<button class="btn-link" data-action="notification-shipment" data-id="${n.shipment_id}">View shipment →</button>`:''}${n.data?.booking_request_id?`<button class="btn-link" data-action="notification-booking">View booking requests →</button>`:''}</div></div>${!n.read_at?'<span class="unread-dot"></span>':''}</div>`).join(''):`<div class="empty-state"><div class="empty-icon">${icon('bell')}</div><strong>No notifications found</strong><p>Shipment updates will appear here when they are created by operations.</p></div>`}${paginatorHtml(meta,'notifications-page')}</section>`;
    host.querySelector('[data-action="mark-all-read"]')?.addEventListener('click',async()=>{try{await api('/notifications/read-all',{method:'PATCH'});state.notificationsUnread=0;showToast('All notifications marked as read.');await renderPage();}catch(err){showToast(err.message,'error');}});
    host.querySelectorAll('[data-action="mark-notification"]').forEach(b=>b.addEventListener('click',async()=>{try{await api(`/notifications/${b.dataset.id}/read`,{method:'PATCH'});state.notificationsUnread=Math.max(0,state.notificationsUnread-1);await renderPage();}catch(err){showToast(err.message,'error');}}));
    host.querySelectorAll('[data-action="notification-shipment"]').forEach(b=>b.addEventListener('click',()=>viewShipment(b.dataset.id)));
    host.querySelectorAll('[data-action="notification-booking"]').forEach(b=>b.addEventListener('click',()=>navigate('bookings')));
    host.querySelectorAll('[data-notif-tab]').forEach(b=>b.addEventListener('click',async()=>{state.filters.notifications={unread:b.dataset.notifTab==='unread'};state.currentPage=1;await renderPage();}));
    host.querySelectorAll('[data-action="notifications-page"]').forEach(b=>b.addEventListener('click',async()=>{state.currentPage=Number(b.dataset.page);await renderPage();}));
  }
  const bookingBadge = (status) => `<span class="booking-status booking-${String(status||'pending_review').toLowerCase()}">${esc(human(status||'PENDING_REVIEW'))}</span>`;
  const moneyFmt = (amount, currency='IDR') => {
    try { return new Intl.NumberFormat('id-ID',{style:'currency',currency,maximumFractionDigits:2}).format(Number(amount||0)); }
    catch { return `${currency} ${fmtNumber(amount)}`; }
  };
  const bookingRoute = (b) => `${b?.origin?.city||b?.origin?.name||'Origin'} → ${b?.destination?.city||b?.destination?.name||'Destination'}`;

  async function renderTransport(host){
    const role=state.user.role;
    const customer=role==='customer';
    const admin=role==='admin';
    if(customer){
      const res=await api('/customer/transport-journeys');
      const trips=paginator(res).items;
      host.innerHTML=`${heading('Layer 3 · Customer portal','Transport journey','View transport trips and the latest available position for shipments assigned to your account.')}<div class="notice"><span class="notice-icon">${icon('info')}</span><div>Position labels distinguish verified provider data, manual updates and stale reports. If no provider position exists, the map will not invent a live location. This view refreshes every 15 seconds when provider data is available.</div></div><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Latest known transport positions</h3><p class="panel-subtitle">Provider reports only · OpenStreetMap</p></div></div><div id="transport-live-map" class="transport-live-map"></div></section><div class="grid-cards">${trips.map(t=>`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">${esc(t.trip_number)}</h3><p class="panel-subtitle">${esc(t.carrier?.name||'Carrier')} · ${esc(t.transport_mode)}</p></div>${statusBadge(t.status)}</div><div class="detail-grid"><div><span class="field-label">Route</span><strong>${esc(t.origin?.name||'Origin')} → ${esc(t.destination?.name||'Destination')}</strong></div><div><span class="field-label">Asset</span><strong>${esc(t.asset?.name||'Not assigned')}</strong></div><div><span class="field-label">Latest position</span><strong>${t.latest_position?`${Number(t.latest_position.latitude).toFixed(5)}, ${Number(t.latest_position.longitude).toFixed(5)}`:'Unavailable'}</strong></div><div><span class="field-label">Source / quality</span><strong>${esc(t.latest_position?.source||'—')} / ${esc(t.latest_position?.quality||'—')}</strong></div></div><div class="panel-foot">${(t.assignments||[]).map(a=>`<span class="chip">${esc(a.shipment?.shipment_number||'Shipment')}</span>`).join('')}</div><div class="table-wrap"><table class="data-table"><thead><tr><th>Observed at (UTC)</th><th>Coordinates</th><th>Source</th><th>Quality</th></tr></thead><tbody>${(t.positions||[]).slice(0,5).map(p=>`<tr><td>${dateFmt(p.observed_at,{year:true})}</td><td>${Number(p.latitude).toFixed(5)}, ${Number(p.longitude).toFixed(5)}</td><td>${esc(p.source)}</td><td>${esc(p.quality)}</td></tr>`).join('')||tableEmpty('No position reports yet.')}</tbody></table></div></section>`).join('')||`<section class="panel empty-state">No transport trips are linked to your shipments yet.</section>`}</div>`;
      const plotted=trips.filter(t=>t.latest_position && t.latest_position.latitude!==null && t.latest_position.longitude!==null);
      if(window.L && document.getElementById('transport-live-map')){
        state.map=L.map('transport-live-map').setView(plotted.length?[Number(plotted[0].latest_position.latitude),Number(plotted[0].latest_position.longitude)]:[20,0],plotted.length?5:2);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap contributors'}).addTo(state.map);
        plotted.forEach(t=>{const p=t.latest_position;L.marker([Number(p.latitude),Number(p.longitude)]).addTo(state.map).bindPopup(`<strong>${esc(t.trip_number)}</strong><br>${esc(t.asset?.name||'Transport asset')}<br>${esc(p.source)} · ${esc(p.quality)}<br>${dateFmt(p.observed_at,{year:true})}`);});
        if(plotted.length>1)state.map.fitBounds(plotted.map(t=>[Number(t.latest_position.latitude),Number(t.latest_position.longitude)]),{padding:[24,24]});
      }
      state.transportRefreshTimer=setTimeout(()=>{if(state.page==='transport'&&state.user?.role==='customer')renderPage();},15000);
      return;
    }
    const [tripRes,assetRes]=await Promise.all([api('/transport-trips?per_page=50'),api('/transport-assets?per_page=100')]);
    const trips=paginator(tripRes).items, assets=paginator(assetRes).items;
    let providerItems=[];
    if(admin){const pr=await api('/tracking-providers');providerItems=pr.data||[];}
    host.innerHTML=`${heading('Layer 3 · Enterprise transport','Transport & tracking','Manage transport assets, trips, shipment assignments and location reports.',role==='operator'?actionBtn('Create trip','transport-create-trip','plus'):'')}
      ${admin?`<div class="grid-cards"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Register transport asset</h3><p class="panel-subtitle">Vessel, truck, aircraft or train.</p></div></div><form id="asset-form" class="form-grid"><div class="form-field"><label>Asset code</label><input name="asset_code" required placeholder="VSL-001"></div><div class="form-field"><label>Name</label><input name="name" required placeholder="MV Cargo Star"></div><div class="form-field"><label>Type</label><select name="asset_type"><option>VESSEL</option><option>TRUCK</option><option>AIRCRAFT</option><option>TRAIN</option></select></div><div class="form-field"><label>Identifier type</label><select name="identifier_type"><option value="">None</option><option>IMO</option><option>MMSI</option><option>REGISTRATION</option><option>ICAO</option><option>DEVICE_ID</option></select></div><div class="form-field"><label>Identifier value</label><input name="identifier_value" placeholder="IMO / MMSI / device ID"></div><div class="form-field"><label>Carrier</label><select name="carrier_id"><option value="">No carrier</option>${(await loadMasterData()).carriers.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div><div class="form-field full"><button class="btn" type="submit">Save transport asset</button></div></form></section>
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Tracking provider configuration</h3><p class="panel-subtitle">Credentials are encrypted at rest. Webhook secret is returned only at creation.</p></div></div><form id="provider-form" class="form-grid"><div class="form-field"><label>Provider name</label><input name="name" required placeholder="AIS Provider"></div><div class="form-field"><label>Type</label><select name="provider_type"><option>AIS</option><option>GPS</option><option>CARRIER</option><option>PORT</option><option>CUSTOMS</option></select></div><div class="form-field"><label>Base URL (optional)</label><input name="base_url" type="url" placeholder="https://api.provider.example"></div><div class="form-field"><label>API credential (optional)</label><input name="credential" type="password" autocomplete="off"></div><div class="form-field"><label>Webhook secret (24+ chars)</label><input name="webhook_secret" type="password" minlength="24" autocomplete="new-password"></div><div class="form-field"><label>Stale after (minutes)</label><input name="stale_after_minutes" type="number" min="1" value="30"></div><div class="form-field full"><button class="btn" type="submit">Save provider</button></div></form><p class="tiny muted">Provider API formats differ. This release accepts signed-by-secret webhook payloads; polling adapters require a provider-specific driver.</p></section></div>`:''}
      ${role==='operator'?`<section class="panel" id="trip-create-panel" hidden><div class="panel-head"><div><h3 class="panel-title">Create transport trip</h3><p class="panel-subtitle">A trip represents one journey or leg.</p></div></div><form id="trip-form" class="form-grid"><div class="form-field"><label>Trip number</label><input name="trip_number" placeholder="Auto-generated if blank"></div><div class="form-field"><label>Carrier</label><select name="carrier_id" required>${(await loadMasterData()).carriers.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div><div class="form-field"><label>Asset</label><select name="transport_asset_id"><option value="">Not assigned</option>${assets.map(a=>`<option value="${a.id}">${esc(a.name)} · ${esc(a.asset_code)}</option>`).join('')}</select></div><div class="form-field"><label>Mode</label><select name="transport_mode"><option>SEA</option><option>ROAD</option><option>AIR</option><option>RAIL</option></select></div><div class="form-field"><label>Origin</label><select name="origin_location_id" required>${(await loadMasterData()).locations.map(l=>`<option value="${l.id}">${esc(locationName(l))}</option>`).join('')}</select></div><div class="form-field"><label>Destination</label><select name="destination_location_id" required>${(await loadMasterData()).locations.map(l=>`<option value="${l.id}">${esc(locationName(l))}</option>`).join('')}</select></div><div class="form-field"><label>Scheduled departure (UTC)</label><input name="scheduled_departure_at" type="datetime-local"></div><div class="form-field"><label>Scheduled arrival (UTC)</label><input name="scheduled_arrival_at" type="datetime-local"></div><div class="form-field full"><label>Notes</label><textarea name="notes"></textarea></div><div class="form-field full"><button class="btn" type="submit">Create trip</button></div></form></section>`:''}
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Transport assets</h3><p class="panel-subtitle">${assets.length} registered assets</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Asset</th><th>Type</th><th>Identifier</th><th>Carrier</th><th>Status</th></tr></thead><tbody>${assets.map(a=>`<tr><td><strong>${esc(a.name)}</strong><div class="cell-secondary">${esc(a.asset_code)}</div></td><td>${esc(a.asset_type)}</td><td>${esc(a.identifier_type||'—')} ${esc(a.identifier_value||'')}</td><td>${esc(a.carrier?.name||'—')}</td><td>${a.is_active?'Active':'Inactive'}</td></tr>`).join('')||tableEmpty('No transport assets registered.')}</tbody></table></div></section>
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Transport trips</h3><p class="panel-subtitle">${trips.length} trips · latest recorded positions only</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Trip</th><th>Carrier / asset</th><th>Route</th><th>Status</th><th>Latest position</th>${role==='operator'?'<th>Actions</th>':''}</tr></thead><tbody>${trips.map(t=>`<tr><td><strong>${esc(t.trip_number)}</strong><div class="cell-secondary">${esc(t.transport_mode)}</div></td><td>${esc(t.carrier?.name||'—')}<div class="cell-secondary">${esc(t.asset?.name||'No asset')}</div></td><td>${esc(t.origin?.city||t.origin?.name||'—')} → ${esc(t.destination?.city||t.destination?.name||'—')}</td><td>${statusBadge(t.status)}</td><td>${t.latest_position?`${Number(t.latest_position.latitude).toFixed(4)}, ${Number(t.latest_position.longitude).toFixed(4)}<div class="cell-secondary">${esc(t.latest_position.source)} · ${esc(t.latest_position.quality)}</div>`:'Unavailable'}</td>${role==='operator'?`<td><div class="table-actions"><button class="btn btn-secondary btn-sm" data-action="trip-assign" data-id="${t.id}">Assign shipment</button></div></td>`:''}</tr>`).join('')||tableEmpty('No transport trips created.')}</tbody></table></div></section>
      ${admin?`<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Configured providers</h3><p class="panel-subtitle">${providerItems.length} provider configurations</p></div></div>${providerItems.map(p=>`<div class="list-row"><div><strong>${esc(p.name)}</strong><div class="cell-secondary">${esc(p.provider_type)} · ${esc(p.driver)} · stale after ${p.stale_after_minutes} min</div></div>${p.is_active?'<span class="state-badge state-resolved">Active</span>':'<span class="state-badge state-open">Inactive</span>'}</div>`).join('')||'<p class="muted">No providers configured.</p>'}</section>`:''}`;
    host.querySelector('#asset-form')?.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));d.carrier_id=d.carrier_id||null;try{await api('/transport-assets',{method:'POST',body:d});showToast('Transport asset saved.');await renderPage();}catch(err){showToast(err.message,'error');}});
    host.querySelector('#provider-form')?.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));d.is_active=true;d.poll_interval_seconds=300;try{await api('/tracking-providers',{method:'POST',body:d});showToast('Provider configuration saved.');await renderPage();}catch(err){showToast(err.message,'error');}});
    host.querySelector('[data-action="transport-create-trip"]')?.addEventListener('click',()=>{const panel=host.querySelector('#trip-create-panel');panel.hidden=false;panel.scrollIntoView({behavior:'smooth'});});
    host.querySelector('#trip-form')?.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));d.transport_asset_id=d.transport_asset_id||null;d.scheduled_departure_at=localIso(d.scheduled_departure_at);d.scheduled_arrival_at=localIso(d.scheduled_arrival_at);try{await api('/transport-trips',{method:'POST',body:d});showToast('Transport trip created.');await renderPage();}catch(err){showToast(err.message,'error');}});
    host.querySelectorAll('[data-action="trip-assign"]').forEach(button=>button.addEventListener('click',async()=>{
      try{
        const shipmentResponse=await api('/shipments?per_page=100&sort=created_at&direction=desc');
        const availableShipments=paginator(shipmentResponse).items.filter(shipment=>shipment.status!=='DELIVERED');
        if(!availableShipments.length){showToast('Belum ada shipment aktif yang bisa ditautkan.','error');return;}
        const customerLabel=shipment=>shipment.customerRecord?.company_name||shipment.customerRecord?.name||shipment.customer?.name||`Customer #${shipment.customer_id}`;
        const customers=[...new Map(availableShipments.map(shipment=>[String(shipment.customer_id),{id:String(shipment.customer_id),name:customerLabel(shipment)}])).values()].sort((a,b)=>a.name.localeCompare(b.name));
        const overlay=document.createElement('div');
        overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
        overlay.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.58);display:flex;align-items:center;justify-content:center;padding:18px;';
        overlay.innerHTML=`<section style="background:var(--panel,#fff);color:var(--text,#172033);width:min(520px,100%);max-height:90vh;overflow:auto;border-radius:16px;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.25)">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px"><div><h3 style="margin:0">Assign shipment</h3><p class="muted" style="margin:5px 0 0">Pilih customer dan shipment yang akan ditautkan ke trip.</p></div><button type="button" class="btn btn-quiet btn-sm" data-close-assignment aria-label="Close">✕</button></div>
          <div class="form-field" style="margin-bottom:14px"><label for="assignment-customer">Customer</label><select id="assignment-customer" class="form-control" style="width:100%"><option value="">Pilih customer</option>${customers.map(customer=>`<option value="${esc(customer.id)}">${esc(customer.name)}</option>`).join('')}</select></div>
          <div class="form-field" style="margin-bottom:14px"><label for="assignment-shipment">Shipment number</label><select id="assignment-shipment" class="form-control" style="width:100%" disabled><option value="">Pilih customer terlebih dahulu</option></select></div>
          <div class="form-field" style="margin-bottom:14px"><label>Route</label><div id="assignment-route" class="notice" style="min-height:42px">Rute akan tampil otomatis setelah shipment dipilih.</div></div>
          <div class="form-field" style="margin-bottom:18px"><label for="assignment-leg">Leg order</label><input id="assignment-leg" type="number" min="1" max="100" value="1" class="form-control" style="width:100%"></div>
          <div style="display:flex;justify-content:flex-end;gap:8px"><button type="button" class="btn btn-secondary" data-close-assignment>Cancel</button><button type="button" class="btn" data-confirm-assignment disabled>Assign shipment</button></div>
        </section>`;
        host.appendChild(overlay);
        const customerSelect=overlay.querySelector('#assignment-customer');
        const shipmentSelect=overlay.querySelector('#assignment-shipment');
        const routeDisplay=overlay.querySelector('#assignment-route');
        const confirmButton=overlay.querySelector('[data-confirm-assignment]');
        let selectedShipment=null;
        const close=()=>overlay.remove();
        overlay.querySelectorAll('[data-close-assignment]').forEach(element=>element.addEventListener('click',close));
        overlay.addEventListener('click',event=>{if(event.target===overlay)close();});
        const updateSelected=()=>{
          selectedShipment=availableShipments.find(shipment=>String(shipment.id)===shipmentSelect.value)||null;
          if(selectedShipment){
            const origin=selectedShipment.origin?.city||selectedShipment.origin?.name||'Origin';
            const destination=selectedShipment.destination?.city||selectedShipment.destination?.name||'Destination';
            routeDisplay.textContent=`${origin} → ${destination}`;
            confirmButton.disabled=false;
          }else{
            routeDisplay.textContent='Rute akan tampil otomatis setelah shipment dipilih.';
            confirmButton.disabled=true;
          }
        };
        customerSelect.addEventListener('change',()=>{
          const customerShipments=availableShipments.filter(shipment=>String(shipment.customer_id)===customerSelect.value);
          shipmentSelect.innerHTML=`<option value="">Pilih shipment</option>${customerShipments.map(shipment=>`<option value="${shipment.id}">${esc(shipment.shipment_number)}</option>`).join('')}`;
          shipmentSelect.disabled=customerShipments.length===0;
          if(customerShipments.length===1)shipmentSelect.value=String(customerShipments[0].id);
          updateSelected();
        });
        shipmentSelect.addEventListener('change',updateSelected);
        confirmButton.addEventListener('click',async()=>{
          const legOrder=Number(overlay.querySelector('#assignment-leg').value);
          if(!selectedShipment||!Number.isInteger(legOrder)||legOrder<1||legOrder>100){showToast('Pilih shipment dan leg order yang valid.','error');return;}
          confirmButton.disabled=true;
          try{
            await api(`/transport-trips/${button.dataset.id}/assignments`,{method:'POST',body:{shipment_id:Number(selectedShipment.id),leg_order:legOrder}});
            close();showToast('Shipment assigned to trip.');await renderPage();
          }catch(error){confirmButton.disabled=false;showToast(error.message,'error');}
        });
      }catch(error){showToast(error.message,'error');}
    }));
  }

  async function renderCustomerWorkspace(host, forcedTab=null){
    const tabs=['all','requests','active','delivered'];
    if(forcedTab && tabs.includes(forcedTab)) state.customerWorkspaceTab=forcedTab;
    const activeTab=tabs.includes(state.customerWorkspaceTab)?state.customerWorkspaceTab:'all';
    const search=(state.customerWorkspaceSearch||'').trim().toLowerCase();
    const [shipmentResponse,bookingResponse]=await Promise.all([
      api('/shipments?per_page=100'),
      api('/booking-requests?per_page=100'),
    ]);
    const shipments=paginator(shipmentResponse).items;
    const bookings=paginator(bookingResponse).items;
    const activeShipments=shipments.filter(x=>x.status!=='DELIVERED');
    const deliveredShipments=shipments.filter(x=>x.status==='DELIVERED');
    const searchable=(row,isBooking)=>{
      const parts=isBooking
        ? [row.request_number,row.cargo_type,row.origin?.name,row.origin?.city,row.destination?.name,row.destination?.city,row.status]
        : [row.shipment_number,row.cargo_type,row.origin?.name,row.origin?.city,row.destination?.name,row.destination?.city,row.status];
      return !search||parts.filter(Boolean).join(' ').toLowerCase().includes(search);
    };
    let rows=[];
    if(activeTab==='all') rows=[
      ...bookings.filter(b=>b.status!=='CONVERTED'&&searchable(b,true)).map(b=>({kind:'request',record:b})),
      ...shipments.filter(s=>searchable(s,false)).map(s=>({kind:'shipment',record:s})),
    ];
    if(activeTab==='requests') rows=bookings.filter(b=>searchable(b,true)).map(b=>({kind:'request',record:b}));
    if(activeTab==='active') rows=activeShipments.filter(s=>searchable(s,false)).map(s=>({kind:'shipment',record:s}));
    if(activeTab==='delivered') rows=deliveredShipments.filter(s=>searchable(s,false)).map(s=>({kind:'shipment',record:s}));

    const bookingAction=(b)=>{
      if(b.status==='NEEDS_REVISION')return `<button class="btn btn-secondary btn-sm" data-action="workspace-revise" data-id="${b.id}">Revise</button>`;
      if(b.status==='QUOTED')return `<button class="btn btn-secondary btn-sm" data-action="workspace-quote" data-id="${b.id}">Review quotation</button>`;
      if(['QUOTE_ACCEPTED','PENDING_PAYMENT'].includes(b.status))return `<button class="btn btn-sm" data-action="workspace-pay" data-id="${b.id}">${b.status==='PENDING_PAYMENT'?'Open payment':'Pay quotation'}</button>`;
      if(b.status==='READY_FOR_CONVERSION')return `<span class="tiny muted">Waiting for shipment creation</span>`;
      if(b.status==='CONVERTED'&&b.shipment_id)return `<button class="btn-link" data-action="workspace-shipment" data-id="${b.shipment_id}">Open shipment →</button>`;
      return `<span class="tiny muted">No action required</span>`;
    };
    const rowHtml=rows.map(({kind,record:r})=>{
      if(kind==='request'){
        const q=r.latest_quotation;
        const payment=r.latest_payment;
        return `<tr><td><div class="cell-primary">${esc(r.request_number)}</div><div class="cell-secondary">Booking request</div></td><td><div class="strong">${esc(bookingRoute(r))}</div><div class="cell-secondary">${esc(r.cargo_type||'Cargo')} · ${fmtNumber(r.package_count)} packages · ${r.total_weight?`${fmtNumber(r.total_weight)} ${esc(r.weight_unit||'KG')}`:'Weight n/a'}</div></td><td>${q?`<div class="strong">${esc(moneyFmt(q.amount,q.currency))}</div><div class="cell-secondary">${esc(q.carrier?.name||'Quotation')}</div>`:(payment?`${esc(payment.status)} payment`:'Not quoted yet')}</td><td>${bookingBadge(r.status)}</td><td><div class="table-actions">${bookingAction(r)}</div></td></tr>`;
      }
      const eta=r.status==='DELIVERED'?r.delivered_at:(r.current_eta||r.expected_arrival_at);
      return `<tr><td><button class="btn-link cell-primary" data-action="workspace-shipment" data-id="${r.id}">${esc(r.shipment_number)}</button><div class="cell-secondary">Shipment</div></td><td><div class="strong">${esc(routeName(r))}</div><div class="cell-secondary">${esc(r.cargo_type||'Cargo')} · ${fmtNumber(r.package_count)} packages · ${r.total_weight?`${fmtNumber(r.total_weight)} ${esc(r.weight_unit||'KG')}`:'Weight n/a'}</div></td><td>${dateFmt(eta,{time:true})}</td><td>${statusBadge(r.status)}</td><td><button class="btn btn-secondary btn-sm" data-action="workspace-shipment" data-id="${r.id}">Track shipment</button></td></tr>`;
    }).join('');
    host.innerHTML=`${heading('Customer portal','My Shipments','View booking requests and confirmed shipments together. Booking requests remain separate from shipment records.',actionBtn('Request shipment','workspace-new-request','plus'))}
      <div class="stats-grid customer-stats" style="margin-bottom:14px">
        ${statCard('All shipments',shipments.length,'Confirmed shipment records','shipments')}
        ${statCard('Active',activeShipments.length,'Not yet delivered','tracking')}
        ${statCard('Delivered',deliveredShipments.length,'Completed shipments','check')}
        ${statCard('Requests',bookings.filter(b=>b.status!=='CONVERTED').length,'Separate booking records','file')}
      </div>
      <section class="panel"><div class="panel-head"><div><h3 class="panel-title">My shipment workspace</h3><p class="panel-subtitle">Requests and shipments are shown in one place; their records and workflow stay separate.</p></div></div>
        <div class="toolbar" style="margin-bottom:12px;flex-wrap:wrap">
          <button class="btn ${activeTab==='all'?'':'btn-secondary'} btn-sm" data-workspace-tab="all">All</button>
          <button class="btn ${activeTab==='requests'?'':'btn-secondary'} btn-sm" data-workspace-tab="requests">Requests (${bookings.length})</button>
          <button class="btn ${activeTab==='active'?'':'btn-secondary'} btn-sm" data-workspace-tab="active">Active Shipments (${activeShipments.length})</button>
          <button class="btn ${activeTab==='delivered'?'':'btn-secondary'} btn-sm" data-workspace-tab="delivered">Delivered (${deliveredShipments.length})</button>
        </div>
        <form id="customer-workspace-search" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="search" placeholder="Search request, shipment or route" value="${esc(state.customerWorkspaceSearch||'')}"></div><button class="btn btn-secondary btn-sm" type="submit">${icon('search')} Search</button><button class="btn btn-quiet btn-sm" id="customer-workspace-clear" type="button">Clear</button></form>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Reference</th><th>Route / cargo</th><th>${activeTab==='requests'?'Quotation / payment':'ETA / quotation'}</th><th>Status</th><th>Action</th></tr></thead><tbody>${rowHtml||tableEmpty(activeTab==='requests'?'No booking requests found.':activeTab==='delivered'?'No delivered shipments found.':'No records found for this view.')}</tbody></table></div>
      </section>`;
    host.querySelectorAll('[data-workspace-tab]').forEach(btn=>btn.addEventListener('click',()=>{state.customerWorkspaceTab=btn.dataset.workspaceTab;renderPage();}));
    host.querySelector('#customer-workspace-search')?.addEventListener('submit',e=>{e.preventDefault();state.customerWorkspaceSearch=new FormData(e.currentTarget).get('search')||'';renderPage();});
    host.querySelector('#customer-workspace-clear')?.addEventListener('click',()=>{state.customerWorkspaceSearch='';renderPage();});
    host.querySelector('[data-action="workspace-new-request"]')?.addEventListener('click',()=>{state.selectedBooking=null;navigate('request-booking');});
    host.querySelectorAll('[data-action="workspace-shipment"]').forEach(btn=>btn.addEventListener('click',()=>viewShipment(btn.dataset.id)));
    host.querySelectorAll('[data-action="workspace-quote"]').forEach(btn=>btn.addEventListener('click',()=>openCustomerQuotationDrawer(bookings.find(x=>String(x.id)===btn.dataset.id))));
    host.querySelectorAll('[data-action="workspace-pay"]').forEach(btn=>btn.addEventListener('click',()=>startBookingPayment(bookings.find(x=>String(x.id)===btn.dataset.id))));
    host.querySelectorAll('[data-action="workspace-revise"]').forEach(btn=>btn.addEventListener('click',()=>{state.selectedBooking=bookings.find(x=>String(x.id)===btn.dataset.id);navigate('request-booking');}));
  }

  async function renderBookings(host){
    const customer=state.user.role==='customer';
    const filter=state.filters.bookings||{};
    const response=await api(`/booking-requests${queryString({search:filter.search||'',status:filter.status||'',per_page:20,page:state.currentPage})}`);
    const {items,meta}=paginator(response);
    const actionFor=(b)=>{
      if(customer){
        if(b.status==='NEEDS_REVISION')return `<button class="btn btn-secondary btn-sm" data-action="booking-revise" data-id="${b.id}">Revise request</button>`;
        if(b.status==='QUOTED')return `<button class="btn btn-secondary btn-sm" data-action="booking-view-quote" data-id="${b.id}">Review quotation</button>`;
        if(b.status==='QUOTE_ACCEPTED')return `<button class="btn btn-sm" data-action="booking-payment" data-id="${b.id}">Continue to payment</button>`;
        if(b.status==='PENDING_PAYMENT')return `<button class="btn btn-sm" data-action="booking-payment" data-id="${b.id}">Open payment</button>`;
        if(b.status==='READY_FOR_CONVERSION')return `<span class="tiny muted">Waiting for operator</span>`;
        if(b.status==='CONVERTED'&&b.shipment_id)return `<button class="btn-link" data-action="booking-shipment" data-id="${b.shipment_id}">Shipment ${esc(b.shipment?.shipment_number||'created')} →</button>`;
        return `<span class="tiny muted">No action required</span>`;
      }
      if(['PENDING_REVIEW','NEEDS_REVISION'].includes(b.status))return `<button class="btn btn-secondary btn-sm" data-action="booking-review" data-id="${b.id}">Review request</button>`;
      if(['APPROVED','QUOTE_DECLINED','QUOTED'].includes(b.status))return `<button class="btn btn-sm" data-action="booking-quote" data-id="${b.id}">${b.status==='QUOTED'?'Refresh quotation':'Prepare quotation'}</button>`;
      if(b.status==='READY_FOR_CONVERSION')return `<button class="btn btn-sm" data-action="booking-convert" data-id="${b.id}">Create shipment</button>`;
      if(b.status==='CONVERTED'&&b.shipment_id)return `<button class="btn-link" data-action="booking-shipment" data-id="${b.shipment_id}">Open shipment →</button>`;
      return `<span class="tiny muted">Waiting for customer</span>`;
    };
    host.innerHTML=`${heading(customer?'Customer portal':'Operations',customer?'My Requests':'Booking Requests',customer?'Track your shipment requests, quotations and next steps.':'Review customer requests, prepare quotations and convert paid bookings into shipments.',customer?actionBtn('Request shipment','new-booking','plus'):'')}<section class="panel"><div class="panel-head"><div><h3 class="panel-title">${customer?'Your booking requests':'Booking review queue'}</h3><p class="panel-subtitle">${meta.total} requests · Booking requests are not shipments until converted by an operator.</p></div></div><form id="booking-filter-form" class="toolbar"><div class="searchbox">${icon('search')}<input class="control" name="search" placeholder="Search request, cargo or customer" value="${esc(filter.search||'')}"></div><select class="control" name="status"><option value="">All statuses</option>${['PENDING_REVIEW','NEEDS_REVISION','APPROVED','QUOTED','QUOTE_ACCEPTED','QUOTE_DECLINED','PENDING_PAYMENT','READY_FOR_CONVERSION','REJECTED','CANCELLED','CONVERTED'].map(x=>`<option value="${x}" ${filter.status===x?'selected':''}>${human(x)}</option>`).join('')}</select><button class="btn btn-secondary btn-sm" type="submit">${icon('filter')} Filter</button><button class="btn btn-quiet btn-sm" type="button" id="clear-booking-filter">Clear</button></form><div class="table-wrap"><table class="data-table"><thead><tr><th>Request</th>${customer?'':'<th>Customer</th>'}<th>Route / cargo</th><th>Submitted</th><th>Status</th><th>Latest quotation</th><th>Action</th></tr></thead><tbody>${items.map(b=>`<tr><td><div class="cell-primary">${esc(b.request_number)}</div><div class="cell-secondary">${fmtNumber(b.package_count)} packages</div></td>${customer?'':`<td><div class="strong">${esc(b.customer?.name||'Customer')}</div><div class="cell-secondary">${esc(b.customer?.email||'')}</div></td>`}<td><div class="strong">${esc(bookingRoute(b))}</div><div class="cell-secondary">${esc(b.cargo_type||'Cargo')}</div></td><td>${dateFmt(b.submitted_at||b.created_at,{time:false,zone:false})}</td><td>${bookingBadge(b.status)}</td><td>${b.latest_quotation?`<div class="strong">${esc(moneyFmt(b.latest_quotation.amount,b.latest_quotation.currency))}</div><div class="cell-secondary">${esc(b.latest_quotation.carrier?.name||'Carrier pending')}</div>`:'<span class="muted">Not prepared</span>'}</td><td><div class="table-actions">${actionFor(b)}</div></td></tr>`).join('')||tableEmpty(customer?'No booking requests yet.':'No requests need attention.')}</tbody></table></div>${paginatorHtml(meta,'bookings-page')}</section>`;
    host.querySelector('#booking-filter-form')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.filters.bookings={search:f.get('search'),status:f.get('status')};state.currentPage=1;await renderPage();});
    host.querySelector('#clear-booking-filter')?.addEventListener('click',async()=>{state.filters.bookings={};state.currentPage=1;await renderPage();});
    host.querySelector('[data-action="new-booking"]')?.addEventListener('click',()=>{state.selectedBooking=null;navigate('request-booking');});
    host.querySelectorAll('[data-action="booking-review"]').forEach(b=>b.addEventListener('click',()=>openBookingReviewDrawer(items.find(x=>String(x.id)===b.dataset.id))));
    host.querySelectorAll('[data-action="booking-quote"]').forEach(b=>b.addEventListener('click',()=>openBookingQuotationDrawer(items.find(x=>String(x.id)===b.dataset.id))));
    host.querySelectorAll('[data-action="booking-view-quote"]').forEach(b=>b.addEventListener('click',()=>openCustomerQuotationDrawer(items.find(x=>String(x.id)===b.dataset.id))));
    host.querySelectorAll('[data-action="booking-payment"]').forEach(b=>b.addEventListener('click',()=>startBookingPayment(items.find(x=>String(x.id)===b.dataset.id))));
    host.querySelectorAll('[data-action="booking-revise"]').forEach(b=>b.addEventListener('click',()=>{state.selectedBooking=items.find(x=>String(x.id)===b.dataset.id);navigate('request-booking');}));
    host.querySelectorAll('[data-action="booking-convert"]').forEach(b=>b.addEventListener('click',()=>convertBooking(b.dataset.id)));
    host.querySelectorAll('[data-action="booking-shipment"]').forEach(b=>b.addEventListener('click',()=>viewShipment(b.dataset.id)));
    host.querySelectorAll('[data-action="bookings-page"]').forEach(b=>b.addEventListener('click',async()=>{state.currentPage=Number(b.dataset.page);await renderPage();}));
  }

  async function renderRequestBooking(host){
    const editing=state.selectedBooking;
    if(editing&&editing.status!=='NEEDS_REVISION'){state.selectedBooking=null;return navigate('bookings',false);}
    const master=await loadMasterData();
    const locations=master.locations||[];
    host.innerHTML=`${heading('Customer portal',editing?'Revise shipment request':'Request a shipment',editing?'Update the information requested by the operator.':'Tell the operations team about the cargo and route you need.',`<button class="btn btn-secondary" data-action="back-bookings">${icon('back')} My Shipments</button>`)}<div class="notice"><span class="notice-icon">${icon('info')}</span><div>This form creates a booking request, not a confirmed shipment. An operator will review the details and prepare a quotation before a shipment number is assigned.</div></div><form id="booking-request-form" class="panel booking-form"><div class="panel-head"><div><h3 class="panel-title">Shipment details</h3><p class="panel-subtitle">Fields marked * are required.</p></div></div><div class="form-grid"><div class="form-field"><label>Origin <span class="req">*</span></label><select name="origin_location_id" required><option value="">Choose origin</option>${locations.map(l=>locationOption(l)).join('')}</select></div><div class="form-field"><label>Destination <span class="req">*</span></label><select name="destination_location_id" required><option value="">Choose destination</option>${locations.map(l=>locationOption(l)).join('')}</select></div><div class="form-field"><label>Cargo type <span class="req">*</span></label><input name="cargo_type" required maxlength="120" value="${esc(editing?.cargo_type||'')}" placeholder="e.g. General cargo"></div><div class="form-field"><label>Number of packages <span class="req">*</span></label><input name="package_count" type="number" min="1" required value="${esc(editing?.package_count||1)}"></div><div class="form-field"><label>Total weight <span class="req">*</span></label><div class="form-grid"><input name="total_weight" type="number" min="0.001" step="0.001" required value="${esc(editing?.total_weight||'')}" placeholder="Weight"><select name="weight_unit"><option>KG</option><option ${editing?.weight_unit==='TON'?'selected':''}>TON</option></select></div></div><div class="form-field"><label>Total volume <span class="req">*</span></label><div class="form-grid"><input name="total_volume" type="number" min="0.001" step="0.001" required value="${esc(editing?.total_volume||'')}" placeholder="Volume"><select name="volume_unit" required><option>CBM</option><option ${editing?.volume_unit==='M3'?'selected':''}>M3</option></select></div></div><div class="form-field"><label>Desired departure · UTC <span class="req">*</span></label><input name="desired_departure_at" type="datetime-local" required value="${inputDate(editing?.desired_departure_at)}"></div><div class="form-field"><label>Desired arrival · UTC <span class="req">*</span></label><input name="desired_arrival_at" type="datetime-local" required value="${inputDate(editing?.desired_arrival_at)}"></div><div class="form-field full"><label>Cargo description</label><textarea name="cargo_description" maxlength="3000" placeholder="Describe the cargo, handling needs or packaging.">${esc(editing?.cargo_description||'')}</textarea></div><div class="form-field full"><label>Notes for operations</label><textarea name="customer_notes" maxlength="3000" placeholder="Additional instructions or preferred schedule.">${esc(editing?.customer_notes||'')}</textarea></div><div class="form-field"><label>Item name <span class="req">*</span></label><input name="item_name" required value="${esc(editing?.items?.[0]?.item_name||editing?.cargo_type||'')}" placeholder="Main item"></div><div class="form-field"><label>Item quantity <span class="req">*</span></label><input name="item_quantity" type="number" min="1" required value="${esc(editing?.items?.[0]?.quantity||1)}"></div></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="back-bookings">Cancel</button><button class="btn" type="submit">${editing?'Send revised request':'Submit request'} ${icon('arrow')}</button></div></form>`;
    if(editing){const form=host.querySelector('#booking-request-form');form.elements.origin_location_id.value=String(editing.origin_location_id);form.elements.destination_location_id.value=String(editing.destination_location_id);}
    host.querySelectorAll('[data-action="back-bookings"]').forEach(b=>b.addEventListener('click',()=>{state.selectedBooking=null;navigate('bookings');}));
    host.querySelector('#booking-request-form')?.addEventListener('submit',async e=>{
      e.preventDefault();const f=new FormData(e.currentTarget);
      const body={origin_location_id:Number(f.get('origin_location_id')),destination_location_id:Number(f.get('destination_location_id')),desired_departure_at:f.get('desired_departure_at')?localIso(f.get('desired_departure_at')):null,desired_arrival_at:f.get('desired_arrival_at')?localIso(f.get('desired_arrival_at')):null,cargo_type:f.get('cargo_type').trim(),cargo_description:f.get('cargo_description')||null,package_count:Number(f.get('package_count')),total_weight:Number(f.get('total_weight')),weight_unit:f.get('weight_unit'),total_volume:f.get('total_volume')?Number(f.get('total_volume')):null,volume_unit:f.get('volume_unit')||'CBM',customer_notes:f.get('customer_notes')||null,items:[{item_name:f.get('item_name').trim(),quantity:Number(f.get('item_quantity')),description:f.get('cargo_description')||null,weight_unit:f.get('weight_unit'),volume_unit:f.get('volume_unit')||'CBM'}]};
      try{await api(editing?`/booking-requests/${editing.id}`:'/booking-requests',{method:editing?'PATCH':'POST',body});state.selectedBooking=null;showToast(editing?'Revised request submitted.':'Booking request submitted.');await navigate('bookings');}catch(err){showToast(err.message,'error');}
    });
  }

  function openBookingReviewDrawer(booking){
    if(!booking)return;
    openDrawer('Review booking request',`${booking.request_number} · ${booking.customer?.name||'Customer'} · ${bookingRoute(booking)}`,`<div class="info-list"><div class="info-row"><span>Cargo</span><strong>${esc(booking.cargo_type)}</strong></div><div class="info-row"><span>Packages</span><strong>${fmtNumber(booking.package_count)}</strong></div><div class="info-row"><span>Weight / volume</span><strong>${esc(booking.total_weight)} ${esc(booking.weight_unit)} · ${esc(booking.total_volume||'—')} ${esc(booking.volume_unit||'')}</strong></div><div class="info-row"><span>Desired departure</span><strong>${dateFmt(booking.desired_departure_at,{time:true})}</strong></div></div><div class="form-field" style="margin-top:15px"><label>Decision <span class="req">*</span></label><select name="decision"><option value="approve">Approve request</option><option value="request_revision">Request revision</option><option value="reject">Reject request</option></select></div><div class="form-field"><label>Operator note <span class="req">*</span> for revision/rejection</label><textarea name="note" placeholder="Explain the decision or information needed."></textarea></div>`,async f=>{await api(`/booking-requests/${booking.id}/review`,{method:'POST',body:{decision:f.get('decision'),note:f.get('note')||null}});closeDrawer();showToast('Booking decision saved.');await renderPage();},'Save decision');
  }

  async function openBookingQuotationDrawer(booking){
    if(!booking)return;
    const carriers=(await api('/carriers?per_page=100')).data||[];const active=carriers.filter(c=>c.is_active);
    if(!active.length){showToast('Tambahkan carrier aktif sebelum membuat penawaran.','error');return;}
    openDrawer('Prepare quotation',`${booking.request_number} · ${bookingRoute(booking)}`,`<div class="notice"><span class="notice-icon">${icon('info')}</span><div>Pilih carrier dan jadwal yang menjadi dasar penawaran biaya. Customer akan menerima penawaran ini untuk disetujui.</div></div><div class="form-field"><label>Carrier <span class="req">*</span></label><select name="carrier_id" required>${active.map(c=>`<option value="${c.id}">${esc(c.name)} · ${esc(c.transport_mode||'Mode n/a')}</option>`).join('')}</select></div><div class="form-grid"><div class="form-field"><label>Quoted amount <span class="req">*</span></label><input name="amount" type="number" min="1" step="0.01" required placeholder="e.g. 2500000"></div><div class="form-field"><label>Currency</label><select name="currency"><option>IDR</option><option>USD</option><option>SGD</option></select></div></div><div class="form-grid"><div class="form-field"><label>Expected departure · UTC <span class="req">*</span></label><input name="expected_departure_at" type="datetime-local" required value="${inputDate(booking.desired_departure_at)}"></div><div class="form-field"><label>Expected arrival · UTC <span class="req">*</span></label><input name="expected_arrival_at" type="datetime-local" required value="${inputDate(booking.desired_arrival_at)}"></div></div><div class="form-field"><label>Quotation valid until · UTC</label><input name="valid_until" type="datetime-local" value="${inputDate(new Date(Date.now()+3*86400000).toISOString())}"></div><div class="form-field"><label>Terms and service notes</label><textarea name="terms" placeholder="Service level, included services, exclusions or payment instructions."></textarea></div>`,async f=>{await api(`/booking-requests/${booking.id}/quotation`,{method:'POST',body:{carrier_id:Number(f.get('carrier_id')),amount:Number(f.get('amount')),currency:f.get('currency'),expected_departure_at:localIso(f.get('expected_departure_at')),expected_arrival_at:localIso(f.get('expected_arrival_at')),valid_until:f.get('valid_until')?localIso(f.get('valid_until')):null,terms:f.get('terms')||null}});closeDrawer();showToast('Quotation sent to customer.');await renderPage();},'Send quotation');
  }

  function openCustomerQuotationDrawer(booking){
    const q=booking?.latest_quotation;if(!q)return showToast('No quotation is available.','error');
    openDrawer('Review quotation',`${booking.request_number} · ${q.carrier?.name||'Carrier'}`,`<div class="booking-quote-total">${esc(moneyFmt(q.amount,q.currency))}</div><div class="info-list"><div class="info-row"><span>Carrier</span><strong>${esc(q.carrier?.name||'—')}</strong></div><div class="info-row"><span>Expected departure</span><strong>${dateFmt(q.expected_departure_at,{time:true})}</strong></div><div class="info-row"><span>Expected arrival</span><strong>${dateFmt(q.expected_arrival_at,{time:true})}</strong></div><div class="info-row"><span>Valid until</span><strong>${dateFmt(q.valid_until,{time:true})}</strong></div></div><div class="notice" style="margin-top:14px"><span class="notice-icon">${icon('info')}</span><div>${esc(q.terms||'Review the service and schedule before accepting this quotation.')}</div></div><div class="form-field" style="margin-top:14px"><label>Action</label><select name="decision"><option value="accept">Accept quotation</option><option value="decline">Decline quotation</option></select></div><div class="form-field"><label>Note (optional)</label><textarea name="note" placeholder="Optional response to the operator."></textarea></div>`,async f=>{const accept=f.get('decision')==='accept';await api(`/booking-requests/${booking.id}/quotation/${accept?'accept':'decline'}`,{method:'POST',body:{note:f.get('note')||null}});closeDrawer();showToast(accept?'Quotation accepted.':'Quotation declined.');await renderPage();},'Confirm decision');
  }

  async function startBookingPayment(booking){
    if(!booking)return;
    try{
      let payment=booking.latest_payment;
      const validPending=payment?.status==='PENDING' && payment?.provider==='midtrans' && payment?.expires_at && Date.parse(payment.expires_at)>Date.now();
      let checkoutUrl=validPending?(payment.provider_data?.redirect_url||null):null;
      // A legacy/simulated or expired attempt is not proof of payment; the API expires it and creates a verified intent.
      if(!validPending){
        const response=await api(`/booking-requests/${booking.id}/payments`,{method:'POST',body:{}});
        payment=response.data;
        checkoutUrl=response.checkout_url||payment?.provider_data?.redirect_url||null;
      }
      if(payment?.provider!=='midtrans'){
        throw new Error('Pembayaran harus melalui Midtrans Sandbox/Production. Pembayaran simulasi tidak dapat mengubah status menjadi PAID.');
      }
      if(!checkoutUrl)throw new Error('Checkout URL Midtrans belum tersedia. Periksa konfigurasi MIDTRANS di server.');
      window.location.assign(checkoutUrl);
    }catch(err){showToast(err.message,'error');}
  }

  async function convertBooking(id){
    if(!confirm('Create a shipment from this approved booking? A unique shipment number will be generated.'))return;
    try{const response=await api(`/booking-requests/${id}/convert`,{method:'POST',body:{}});showToast(`Shipment ${response.data.shipment_number} created.`);await renderPage();}catch(err){showToast(err.message,'error');}
  }

  function renderProfile(host){
    host.innerHTML=`${heading('Customer portal','Profile & preferences','Your account information and access scope are managed by your administrator.')}
      <div class="grid-2-1"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Personal information</h3><p class="panel-subtitle">Your account contact details</p></div></div><div style="display:flex;align-items:center;gap:12px;margin-bottom:20px"><div class="avatar" style="height:48px;width:48px;font-size:14px">${esc(initial(state.user.name))}</div><div><div class="strong">${esc(state.user.name)}</div>${roleBadge(state.user.role)}</div></div><div class="info-list"><div class="info-row"><span>Full name</span><strong>${esc(state.user.name)}</strong></div><div class="info-row"><span>Email address</span><strong>${esc(state.user.email)}</strong></div><div class="info-row"><span>Role</span><strong>Customer</strong></div><div class="info-row"><span>Account since</span><strong>${dateFmt(state.user.created_at,{time:false,zone:false})}</strong></div></div><div class="notice" style="margin-top:18px"><span class="notice-icon">${icon('info')}</span><div>Profile editing and password change are not exposed by the current backend API. Contact your administrator to verify account changes.</div></div></section>
      <aside style="display:grid;gap:14px"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Account access</h3><p class="panel-subtitle">Managed by your administrator</p></div></div><div class="info-list"><div class="info-row"><span>Organization</span><strong>Customer account</strong></div><div class="info-row"><span>Role</span><strong>Customer</strong></div><div class="info-row"><span>Shipment visibility</span><strong>Own shipments only</strong></div><div class="info-row"><span>Account status</span><strong><span class="severity-badge severity-on_time">Active</span></strong></div></div></section><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Security</h3><p class="panel-subtitle">Current session</p></div></div><div class="info-list"><div class="info-row"><span>Authentication</span><strong>Laravel Sanctum</strong></div><div class="info-row"><span>Session storage</span><strong>Current browser tab</strong></div></div><button class="btn btn-secondary" style="width:100%;margin-top:14px" data-action="logout">${icon('logout')} Sign out</button></section></aside></div>`;
    host.querySelector('[data-action="logout"]')?.addEventListener('click',logout);
  }

  async function openGlobalExceptionDrawer(){
    const response=await api('/shipments?per_page=100');const shipments=response.data||[];
    if(!shipments.length){showToast('Create a shipment before adding an exception.','error');return;}
    openDrawer('Add exception','Choose the affected shipment and record the disruption.',`<div class="form-field"><label>Shipment <span class="req">*</span></label><select name="shipment_id" required>${shipments.map(s=>`<option value="${s.id}">${esc(s.shipment_number)} · ${esc(customerName(s))} · ${esc(routeName(s))}</option>`).join('')}</select></div><div class="form-field"><label>Exception type <span class="req">*</span></label><select name="exception_type" required>${EXCEPTION_TYPES.map(t=>`<option value="${t}">${human(t)}</option>`).join('')}</select></div><div class="form-field"><label>Severity <span class="req">*</span></label><select name="severity"><option>LOW</option><option selected>MEDIUM</option><option>HIGH</option></select></div><div class="form-field"><label>Title <span class="req">*</span></label><input name="title" required maxlength="150" placeholder="Short customer-friendly title"></div><div class="form-field"><label>Description</label><textarea name="description" placeholder="Describe the disruption."></textarea></div><div class="notice"><span class="notice-icon">${icon('info')}</span><div>New exceptions begin as OPEN. Delay does not automatically create an exception; severity is selected independently.</div></div>`,async f=>{const id=f.get('shipment_id');await api(`/shipments/${id}/exceptions`,{method:'POST',body:{exception_type:f.get('exception_type'),severity:f.get('severity'),title:f.get('title').trim(),description:f.get('description')||null}});closeDrawer();showToast('Exception created and customer notified.');await renderPage();},'Create exception');
  }

  async function start(){
    if(state.token){await enterWorkspace();}
    else showLanding();
  }
  start();
})();
