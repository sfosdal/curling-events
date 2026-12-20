(function (global) {
  'use strict';

  var TEAMS = [];

  var VENUES = {
    'USA Curling Nationals': {
      capacity: 1500,
      type: 'sports',
      cssVar: '--v-usac',
      color: '#86b4ea',
      url: 'https://www.usacurling.org/championships',
      icon: 'marks/venues/usacurling.org.png',
    },
    'World Curling': {
      capacity: 5000,
      type: 'sports',
      cssVar: '--v-wcf',
      color: '#ea9a86',
      url: 'https://results.worldcurling.org/Championship',
      icon: 'marks/venues/worldcurling.org.png',
    },
    'Grand Slam of Curling': {
      capacity: 4000,
      type: 'sports',
      cssVar: '--v-gsoc',
      color: '#eadb86',
      url: 'https://www.thegrandslamofcurling.com/events',
      icon: 'marks/venues/thegrandslamofcurling.com.png',
    },
    'World Tour': {
      capacity: 1000,
      type: 'sports',
      cssVar: '--v-tour',
      color: '#86eaea',
      url: 'https://www.curlingzone.com/schedule.php',
      icon: 'marks/venues/curlingzone.com.png',
    },
    'Granite Curling Club': {
      capacity: 200,
      type: 'sports',
      area: 'town',
      cssVar: '--v-granite',
      color: '#86eabe',
      url: 'https://curlingseattle.org/bonspiels',
      icon: 'marks/venues/curlingseattle.org.png',
      alias: /granite curling/i,
      geo: [47.7224, -122.3447], town: 'Seattle, WA',
    },
    'Evergreen Curling Club': {
      capacity: 150,
      type: 'sports',
      area: 'town',
      cssVar: '--v-evergreen',
      color: '#a4ea86',
      url: 'https://www.evergreencurling.org/',
      icon: 'marks/venues/evergreencurling.org.png',
      alias: /evergreen curling/i,
      geo: [45.4895, -122.7919], town: 'Beaverton, OR',
    },
    'Northwest': {
      capacity: 150,
      type: 'sports',
      area: 'town',
      cssVar: '--v-northwest',
      color: '#86dcea',
      url: 'https://www.usacurling.org/bonspiel-calendar',
      icon: 'marks/venues/usacurling.org.png',
      states: ['Washington', 'Oregon', 'Idaho', 'Montana', 'Alaska'],
    },
    'Midwest': {
      capacity: 150,
      type: 'sports',
      area: 'town',
      cssVar: '--v-midwest',
      color: '#c286ea',
      url: 'https://www.usacurling.org/bonspiel-calendar',
      icon: 'marks/venues/usacurling.org.png',
      states: ['Wisconsin', 'Minnesota', 'Michigan', 'Illinois', 'Indiana', 'Ohio', 'Iowa', 'Nebraska', 'North Dakota', 'South Dakota', 'Missouri', 'Kansas'],
    },
    'Northeast': {
      capacity: 150,
      type: 'sports',
      area: 'town',
      cssVar: '--v-northeast',
      color: '#ea86b8',
      url: 'https://www.usacurling.org/bonspiel-calendar',
      icon: 'marks/venues/usacurling.org.png',
      states: ['Maine', 'New Hampshire', 'Vermont', 'Massachusetts', 'Rhode Island', 'Connecticut', 'New York', 'New Jersey', 'Pennsylvania', 'Maryland', 'Delaware', 'District of Columbia', 'Virginia', 'West Virginia'],
    },
    'South': {
      capacity: 150,
      type: 'sports',
      area: 'town',
      cssVar: '--v-south',
      color: '#eab886',
      url: 'https://www.usacurling.org/bonspiel-calendar',
      icon: 'marks/venues/usacurling.org.png',
      states: ['Texas', 'North Carolina', 'South Carolina', 'Georgia', 'Florida', 'Tennessee', 'Alabama', 'Kentucky', 'Louisiana', 'Arkansas', 'Oklahoma', 'Mississippi'],
    },
    'Canada': {
      capacity: 500,
      type: 'sports',
      area: 'town',
      cssVar: '--v-canada',
      color: '#ea8686',
      url: 'https://www.curlingzone.com/schedule.php',
      icon: 'marks/venues/curlingzone.com.png',
    },
    'Mountain & Southwest': {
      capacity: 150,
      type: 'sports',
      area: 'town',
      cssVar: '--v-mountain',
      color: '#d0ea86',
      url: 'https://www.usacurling.org/bonspiel-calendar',
      icon: 'marks/venues/usacurling.org.png',
      states: ['California', 'Nevada', 'Arizona', 'Utah', 'Colorado', 'New Mexico', 'Wyoming', 'Hawaii'],
    },
  };

  var FEEDS = [
    { kind: 'icsfile', label: 'Dakota Territory Curling Association', venue: 'Midwest', url: 'https://calendar.google.com/calendar/ical/e6b57480ec3c946e9073c18ba27336a79195b1c2c7b8251c1fc86b695dae5727%40group.calendar.google.com/public/basic.ics' },
    { kind: 'tribe', label: 'Midwest Curling Association', venue: 'Midwest', url: 'https://www.midwestcurling.com/wp-json/tribe/events/v1/events' },
  ];

  var DEFAULT_ON = Object.keys(VENUES);
  var DEFAULT_OFF = [];
  var PREFS_KNOWN_FROM = null;

  var TYPES = [
    { key: 'expo', label: 'Learn to Curl', title: 'Learn-to-curl sessions, try-curling nights and open houses' },
    { key: 'sports', label: 'Competitions', title: 'Championships, Slams, playdowns, qualifiers and bonspiels' },
    { key: 'community', label: 'Clinics & Club Nights', title: 'Clinics, camps, club nights and the rest of the club calendar' },
    { key: 'officials', label: 'Officials & Instructors', title: 'Officiating, instructor, coaching and ice-technician courses' },
  ];
  var MOVIE_VENUE = null;

  var CODE_LENGTH = 4;
  var REGISTRY = [
    ['venue', 'USA Curling Nationals'], ['venue', 'World Curling'], ['venue', 'Grand Slam of Curling'],
    ['venue', 'Granite Curling Club'], ['venue', 'Evergreen Curling Club'], ['venue', 'Northwest'], ['venue', 'Midwest'], ['venue', 'Northeast'], ['venue', 'South'], ['venue', 'Mountain & Southwest'],
    ['badge', 'sports'], ['badge', 'community'],
    ['cap', 'stadium'], ['cap', 'arena'], ['cap', 'hall'], ['cap', 'room'],
    ['venue', 'World Tour'], ['venue', 'Canada'], ['badge', 'expo'],
    ['badge', 'officials'],
  ];

  var WORDS = {
    teamCity: '',
    presetDefault: 'Every championship and every bonspiel — Nationals, World Curling, the Grand Slam, the World Tour, Granite, Evergreen, every region and Canada',
    presetNeighborhood: 'The championships only — USA Curling Nationals, World Curling, the Grand Slam and the World Tour',
    presetBig: 'The arena events only — World Curling and the Grand Slam',
    phrases: { all: 'Showing everything.', none: 'Showing nothing yet — open Filter and pick some rows.', neighborhood: 'Showing the championships only.', big: 'Showing World Curling and the Grand Slam only.' },
  };

  function nthWeekday(y, month, weekday, n) { var d = new Date(y, month, 1); while (d.getDay() !== weekday) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + (n - 1) * 7); return d; }
  function lastMonday(y, month) { var d = new Date(y, month + 1, 0); while (d.getDay() !== 1) d.setDate(d.getDate() - 1); return d; }
  var HOLIDAYS = function (y) {
    return [
      [new Date(y, 0, 1), "New Year's Day"],
      [nthWeekday(y, 0, 1, 3), 'Martin Luther King Jr. Day'],
      [nthWeekday(y, 1, 1, 3), "Presidents' Day"],
      [lastMonday(y, 4), 'Memorial Day'],
      [new Date(y, 5, 19), 'Juneteenth'],
      [new Date(y, 6, 4), 'Independence Day'],
      [nthWeekday(y, 8, 1, 1), 'Labor Day'],
      [nthWeekday(y, 9, 1, 2), 'Columbus Day'],
      [new Date(y, 10, 11), 'Veterans Day'],
      [nthWeekday(y, 10, 4, 4), 'Thanksgiving'],
      [new Date(y, 11, 25), 'Christmas Day'],
    ];
  };

  global.LQACity = {
    key: 'curling',
    defaultPreset: 'default',
    name: 'Curling',
    site: 'https://curling.events/',
    userAgent: 'Mozilla/5.0 (compatible; curling-events/1.0; +https://curling.events/)',
    tz: 'America/Los_Angeles', tzName: 'Pacific',
    state: 'USA', stateOutline: null,
    ics: { name: 'Curling Events', short: 'Curling Events', teams: 'Curling', prodid: '-//here.events//curling-events//EN', uidDomain: 'fosdal.net',
      desc: 'Upcoming curling — USA Curling national championships\, World Curling\, the Grand Slam of Curling\, bonspiels\, learn-to-curls and courses at Granite (Seattle)\, Evergreen (Beaverton) and ninety clubs across the country\, and Canada\'s tour and provincials' },
    teams: TEAMS,
    venues: VENUES,
    feeds: FEEDS,
    map: {
      kind: 'world',
      pins: 'places',
      bbox: [-48, -170, 72, 180],
      home: [24, -130, 60, -52],
      states: ['USA', 'CAN'],
      labels: [
        { name: 'Canada', lat: 56, lon: -103, anchor: 'middle', dy: 0 },
        { name: 'United States', lat: 39.5, lon: -99, anchor: 'middle', dy: 0 },
        { name: 'Scotland', lat: 56.8, lon: -4.2, anchor: 'end' },
        { name: 'Sweden', lat: 62.5, lon: 15.5, anchor: 'start' },
        { name: 'Switzerland', lat: 46.8, lon: 8.2, anchor: 'start' },
        { name: 'Japan', lat: 36.5, lon: 138.5, anchor: 'start' },
        { name: 'Korea', lat: 36.5, lon: 127.8, anchor: 'end' },
        { name: 'New Zealand', lat: -42, lon: 172.5, anchor: 'end' },
        { name: 'Pacific Ocean', lat: 20, lon: -150, kind: 'water', anchor: 'middle' },
        { name: 'Atlantic Ocean', lat: 30, lon: -45, kind: 'water', anchor: 'middle' },
      ],
    },
    defaultOn: DEFAULT_ON,
    defaultOff: DEFAULT_OFF,
    prefsKnownFrom: PREFS_KNOWN_FROM,
    types: TYPES,
    movieVenue: MOVIE_VENUE,
    groundsVenue: null,
    codeLength: CODE_LENGTH,
    registry: REGISTRY,
    words: WORDS,
    holidays: HOLIDAYS,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
