// length of the line to be drawn
let length;
let years;
let data = {};
let dates = [];
let kdates = [];
let kw = 40;
let kh = 40;
let x;
let y;
let mobile = false;
let yelo;
let hdr;
let canvas;
let pageLength = 5000;
let txtSize = 20;

let yrs = [{year: 2024.09,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/reel/DAdFF0loKrs/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.09,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C_iJrqko6OJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.08,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.cafeoto.co.uk/events/elvin-brandhi-residency-3/"},
          {year: 2024.07,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C9RqyiwCIbU/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.07,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/reel/C9PfKbhIH4D/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.07,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://fb.me/e/2eOsI3xwo"},{year: 2024.06,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.tate.org.uk/whats-on/tate-britain/joshua-woolford-new-dialogues-with-sound"},{year: 2024.06,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C8Jve1eIL1i/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024,
          x: 0,
          y: 0,
          type: "year",
          write: 2024,},{year: 2024.04,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C5YLB3UN_F8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.04,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://ronnells.se/events/frim-52-exotic-sin-signe-emmeluth-hanne-de-backer-duo/"},{year: 2024.03,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://facebook.com/events/s/krautock-karaoke-vol62-11th-an/277680708697835/"},{year: 2024.03,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://extra.resonance.fm/episodes/outlands-network-presents-penumbra-kenichi-iwasa-live-from-ormside-projects-2024-03-28"},{year: 2024.03,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C42mWMmoqDA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.03,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C3SZqT8IUgS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.03,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.seeyousound.org/eng/tutto-questo-sentire-exhibition/"},{year: 2024.03,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C3-oR0BN5i0/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.02,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/reel/C35LjxXNvwi/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.02,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.modernamuseet.se/malmo/sv/exotic-sin/"},{year: 2024.02,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C3nSS21IJIF/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.02,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.cafeoto.co.uk/events/random-gear-festival/"},
          {year: 2024.02,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C3Jm78Yx5eJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.02,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C3EnF_TrBcb/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.02,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/C29csiKL_r_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="},{year: 2024.01,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://norient.com/festival/block07"},
          {year: 2023.012,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.cafeoto.co.uk/events/oto-bar-27-december-2023/"},{year: 2024.012,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.thehorsehospital.com/events/sicko"},{year: 2023.12,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.ica.art/live/tqs-landscapes"},{year: 2023.03,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/CqLHcGnMHda/"},{year: 2023.04,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.bbc.co.uk/programmes/m001kpl9"},{year: 2011.03,
          x: 0,
          y: 0,
          type: "music",
          url: "https://www.discogs.com/release/5709163-Masters-Acid-Witch-Mountain"},{year: 2021.10,
          x: 0,
          y: 0,
          type: "music",
          url: "https://www.discogs.com/release/21101395-Vanishing-Twin-Ookii-Gekkou"},
          {year: 2023.05,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/CnUr0c3JmcE/"},{year: 2023.06,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.terraformafestival.com/program/"},{year: 2013.09,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://thequietus.com/articles/13400-xaviers-saint-nicholas-newcastle-wire-tour"},{year: 2012.01,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/34430869"},{year: 2014.03,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/88828843"},{year: 2013.01,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/60485549"},{year: 2004.09,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/34195624"},{year: 2002.08,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/34195479"},{year: 1999.09,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/33663321"},{year: 2001.11,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/33115850"},{year: 2014.03,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/87992192"},{year: 2012.05,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/43201019"},{year: 2013.10,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://www.discogs.com/release/8113432-Tim-Burgess-Dan-Tombs-The-Stimulus-Package-Videos-for-Oh-No-I-Love-You-by-Dan-Tombs-"},{year: 2014.06,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://www.youtube.com/watch?v=KeaAEbk8gcI"},{year: 2013.08,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://www.youtube.com/watch?v=d5tmaRH9trQ"},
          {year: 2010.08,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://vimeo.com/29438043"},
          {year: 2014.08,
          x: 0,
          y: 0,
          type: "music-video",
          url: "https://youtube.com/watch?v=Ynkd1g7lOyQ&si=EnSIkaIECMiOmarE"},{year: 2017.08,
          x: 0,
          y: 0,
          type: "music",
          url: "https://richardfearless.bandcamp.com/album/night-blind"},
          {year: 2017.04,
          x: 0,
          y: 0,
          type: "performance",
          url: "https://www.instagram.com/p/BTOr2ahAZWT/"},{year: 2010.05,
          x: 0,
          y: 0,
          type: "music",
          url: "https://www.discogs.com/release/3084851-Chrome-Hoof-Crush-Depth"},{year: 2022.04,
          x: 0,
          y: 0,
          type: "music",
          url: "https://www.discogs.com/release/22741910-Alabaster-DePlume-Gold-Go-Forward-In-The-Courage-Of-Your-Love"},{year: 2022.04,
          x: 0,
          y: 0,
          type: "music",
          url: "https://www.discogs.com/release/23168864-Alexis-Taylor-Silence"},{year: 2020.10,
          x: 0,
          y: 0,
          type: "music",
          url: "https://groupa.bandcamp.com/track/kenichi-iwasa-xallab-2"},{year: 2021.10,
          x: 0,
          y: 0,
          type: "music",
          url: "https://davidornettecherry.bandcamp.com/track/cosmic-nomad"},{year: 2020.12,
          x: 0,
          y: 0,
          type: "music",
          url: "https://danielblumberg.bandcamp.com/track/on-on-8"},{year: 2021.02,
          x: 0,
          y: 0,
          type: "music",
          url: "https://luttolento.bandcamp.com/track/wheel"},{year: 2022.09,
          x: 0,
          y: 0,
          type: "music",
          url: "https://haunterrecords.bandcamp.com/track/untitled-feat-kenichi-iwasa"},{year: 2023.02,
          x: 0,
          y: 0,
          type: "music",
          url: "https://alexandertucker.bandcamp.com/album/alexander-tucker-keith-collins-fifth-continent"},{year: 2018,
          x: 0,
          y: 0,
          type: "year",
          write: 2018},{year: 2016,
          x: 0,
          y: 0,
          type: "year",
          write: 2016},{year: 2015,
          x: 0, 
          y: 0,
          type: "year",
          write: 2015},{year: 2014,
          x: 0,
          y: 0,
          type: "year",
          write: 2014},{year: 2011,
            x: 0, 
            y: 0,
            type: "year",
            write: 2011},{year: 2014.07,
           x: 0,
           y: 0,
           type: "music-video",
           url: "https://vimeo.com/104935123"},{year: 2020.03,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.youtube.com/watch?v=bXQttusDQr0&ab_channel=DaisyDickinson"},{year: 2019.06,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.somersethouse.org.uk/whats-on/get-up-stand-up-now/get-up-stand-up-now-x-somerset-house-studios/dreaming-diasporas"},{year: 2019.03,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.instagram.com/p/B2FULMqnIBH/"},{year: 2019.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://designmuseum.org/whats-on/talks-courses-and-workshops-not-in-use-2/linder-another-music-in-a-different-arcadia#"},{year: 2018.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.instagram.com/p/Bn_3rooh6tI/"},{year: 2018.06,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://nottinghamcontemporary.org/record/relativity-suite-a-live-music-event-inspired-by-moki-and-don-cherry/"},{year: 2018.11,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.youtube.com/watch?v=wAvX3QKe1Lg&ab_channel=ArtontheUnderground"},{year: 2019.10,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.ursss.com/2019/10/maxwell-sterling-kenichi-iwasa/"},{year: 2019.11,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.facebook.com/events/set/club-mutante-w-sense-fracture-maxwell-sterling-kenichi-iwasa/2771692499515686/"},{year: 2021.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.blankforms.org/events/organic-music-societies-at-gong-tomorrow-copenhagen"},{year: 2021.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.pinaultcollection.com/fr/boursedecommerce/organic-music-societies-hommage-don-et-moki-cherry"},{year: 2021.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.instagram.com/p/CTfFjDqjjNw/"},{year: 2022.01,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.cafeoto.co.uk/events/exotic-sin/"},{year: 2022.02,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.clotmag.com/news/event-improvisation-and-experimental-sound-performances-at-fodls-futur-shock-london"},{year: 2022.03,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://ra.co/events/1506239"},{year: 2022.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://earthackney.co.uk/events/beatrice-dillon-kuljit-bhamra-01-09-2022/"},{year: 2022.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.instagram.com/p/CihBj9SMt5z/"},{year: 2022.09,
           x: 0,
           y: 0,
           type: "performance",
           url: "https://www.blankforms.org/events/exotic-sin-and-anja-lauvdal-nate-wooley-duo"},{year: 1996,
           x: 0,
           y: 0,
           type: "year",
           write: 1996},{year: 2020.03, 
            x: 0, 
            y: 0, 
            type: "performance", 
            url: "https://www.youtube.com/watch?v=j-bGFUDwShk&ab_channel=Kettle%27sYard"},
  {year: 2019.03, 
           x: 0, 
           y: 0, 
           type: "performance", 
           url: "https://wwd.com/feature/british-fashion-industry-pays-tribute-to-troublemaker-judy-blame-1203082902/"},
  {year: 2018.06, 
            x: 0, 
            y: 0, 
            type: "performance", 
            url: "https://cineglobe.ch/speakers/full-body-scan/"},{year: 2020, 
            x: 0, 
            y: 0, 
            type: "year",
            write: 2020},{year: 2019, 
            x: 0,
            y: 0, 
            type: "year", 
            write: 2019},{year: 2014.12, 
            url: "https://www.thelineofbestfit.com/videos/video-interviews/east-india-youth-documentary-heaven-london",
            x: 0,
            y: 0, 
            type: "music-video"},{year:2020.03,
            url: "https://music.apple.com/jp/album/time-very-near/1494013874",
            type: "music",
            x: 0,
            y:0},{
  year: 2011.11,
  x: 0,
  y: 0,
  type: "music-video",
  url: "https://youtu.be/Xon_WlCZxTY"
},
  {year: 1977,
  x:0,
  y:0, 
  type: "year",
  write: 1977},
  {
    year: 2017,
    x: 0,
    y: 0,
    type: "year",
    write: 2017,
  },
  {
    year: 2022,
    x: 0,
    y: 0,
    type: "year",
    write: 2022,
  },
  {
    year: 2023,
    x: 0,
    y: 0,
    type: "year",
    write: 2023,
  },
  {
    year: 2021.04,
    url: "https://thevinylfactory.com/news/maxwell-sterling-turn-of-phrase-vinyl/",
    x: 0,
    y: 0,
    type: "music",
  },
  {
    year: 2022.09,
    url:
      "https://sebsartlist.com/events/large-scale-group-show-pigeon-park-2-3pm-performance",
    type: "performance",
    x: 0,
    y: 0,
  },
  {
    year: 2015.04,
    url: "https://www.youtube.com/watch?v=9h4Ur4hagMY&ab_channel=wirehq",
    type: "music-video",
    x: 0,
    y: 0,
  },
  {
    year: 2019.09,
    url:
      "https://www.cafeoto.co.uk/events/david-ornette-cherry-and-organic-notes-ensemble/",
    type: "performance",
    x: 0,
    y: 0,
  },
  {
    year: 2022.02,
    url: "https://www.kunsthall.no/en/events/2421-2022-02-04/",
    type: "performance",
    x: 0,
    y: 0,
  },
  {
    year: 2020.09,
    url: "https://danielblumberg.bandcamp.com/track/on-on-8",
    type: "music",
    x: 0,
    y: 0,
  },
  {
    year: 2014.04,
    url: "https://www.youtube.com/watch?v=W-V7ivdgG2g&ab_channel=BONINGEN",
    x: 0,
    y: 0,
    type: "music-video",
  },
  {
    year: 2022.06,
    url:
      "https://www.munchmuseet.no/en/whats-on-arkiv/organic-music-societies--exotic-sin-med-tyson--neneh-cherry--anja-lauvdal--joakim-heibo/",
    type: "performance",
    x: 0,
    y: 0,
  },
  {
    year: 2017,
    url: "https://www.youtube.com/watch?v=kTdFOaGAKLk&ab_channel=LissonGallery",
    type: "performance",
    x: 0,
    y: 0,
  },
  {
    year: 2023.03,
    url:
      "https://labecque.ch/archives/#alexander-tucker-presents-fifth-continent",
    type: "performance",
    x: 0,
    y: 0,
  },
  {
    year: 2022.02,
    url: "https://p-a-n.org/product/beatrice-dillon-workaround-pan-106/",
    type: "music",
    x: 0,
    y: 0,
  },
  {
    year: 2022.12,
    url:
      "https://pifpaf.cz/en/events/paf-olomouc-2022/program/rebecca-salvadori-messengers-calling-1-kenichi-iwasa",
    type: "performance",
  },
  {
    year: 2020,
    url:
      "https://www.youtube.com/watch?v=SsI_9A0qwXs&t=16s&ab_channel=ExoticSin",
    x: 0,
    y: 0,
    type: "music-video",
  },
  {
    year: 2019,
    url: "https://www.blankforms.org/publications/exotic-sin-customers-copy",
    x: 0,
    y: 0,
    type: "music",
  },
  {
    year: 2019,
    url: "https://www.youtube.com/watch?v=G06sBvk5khw&ab_channel=GrimmGrimm",
    x: 0,
    y: 0,
    type: "music-video",
  },
  {
    year: 2014,
    url:
      "https://www.youtube.com/watch?v=ckqicsZD2xI&feature=youtu.be&ab_channel=GregFromDeerhoof",
    x: 0,
    y: 0,
    type: "music-video",
  },
  {
    type: "empty",
  },
];

// function preload() {
// //
// }

function loadData() {
  // let dates = data.years;
  let dates = yrs;
  console.log(dates);
  let i = 0;
  // push the data into a new array to be used
  for (const d of dates) {
    kdates.push(d);
  }
}

function setup() {
 
  //check if on mobile or not
 detectMob();
  if (mobile === true) {
    canvas = createCanvas(window.innerWidth, pageLength);
    length = pageLength;
    //starting points
    y = 0;
    x = width * 0.5;
    kw = 20;
    kh = 20;
  }
  if (mobile === false) {
    canvas = createCanvas(pageLength, window.innerHeight);
    length = pageLength;
    x = 0;
    y = height * 0.5;
     kw = 30;
    kh = 30;
  }
  loadData();
  document.addEventListener("gesturestart", function (e) {
    e.preventDefault();
    return false;
  });

  //sort kdates by numerical value
  kdates.sort(compare);
  
}

function draw() {
   background(0);
  clear();
 

  theTimeline();

noLoop();
}

const linkElement = document.createElement("a");
linkElement.id = "link";
window.document.body.appendChild(linkElement);

function mousePressed() {
  console.log("you clicked", mouseX, mouseY);
  const clickedX = mouseX;
  const clickedY = mouseY;
  for (const k of kdates) {
    console.log(k);
    if (
      clickedX >= k.x - kw / 2 &&
      clickedX <= k.x + kw / 2 &&
      clickedY >= k.y - kh / 2 &&
      clickedY <= k.y + kh / 2
    ) {
      console.log("you clicked", k.url);
      window.open(k.url, "_blank");
    }
  }
}

function touchStarted() {
  console.log("you touched", mouseX, mouseY);
  const clickedX = mouseX;
  const clickedY = mouseY;
  for (const k of kdates) {
    console.log(k);
    if (
      clickedX >= k.x - kw / 2 &&
      clickedX <= k.x + kw / 2 &&
      clickedY >= k.y - kh / 2 &&
      clickedY <= k.y + kh / 2
    ) {
      console.log("opening", k.url, k.x, k.y, mouseX, mouseY);
      // window.open(k.url, "_blank");

      const link = document.getElementById("link");
      link.setAttribute("href", k.url);
      link.click();
    }
  }
}

function compare(a, b) {
  const yearA = a.year;
  const yearB = b.year;

  let comparison = 0;
  if (yearA > yearB) {
    comparison = -1;
  } else if (yearA < yearB) {
    comparison = 1;
  }
  return comparison;
}

function detectMob() {
  if (window.matchMedia("(max-width: 896px)").matches) {
    console.log("ur on mobile");
    mobile = true;
    pageLength=4000;
  } else {
    console.log("ur on desktop");
    mobile = false;
    pageLength=5000;
  }
}

function windowResized() {
  detectMob();
  if (mobile === true) {
    clear();

    resizeCanvas(window.innerWidth, pageLength);
    length = height;
    //starting points
    y = 0;
    x = width * 0.5;
     kw = 20;
    kh = 20;
  }
  if (mobile === false) {

    resizeCanvas(pageLength, window.innerHeight);
    length = width;
    x = 0;
    y = height * 0.5;
     kw = 30;
    kh = 30;
  }
  theTimeline();
}

function start() {
  
}

function theTimeline() {
  
  //Start line
  beginShape();
  noFill();
  stroke(220);
  strokeWeight(2);
  curveVertex(x, y);
  curveVertex(x, y);

  // Draw rest of line
  for (const k of kdates) {
    if (mobile === true) {
      xRand = random(-(width * 0.125), width * 0.125);
      let theX = (x += xRand);

      curveVertex(theX, (y += length / kdates.length));
      //store positions in kdates array
      k.y = y;
      k.x = theX;
    } else if (mobile === false) {
      yRand = random(-(height * 0.125), height * 0.125);

      // boounce height if too high or low
      let theY = (y += yRand);
      if (theY === 100 || theY <= 100) {
        console.log(theY);
        theY = theY + random(100, 200);
      } else if (theY === height - 100 || theY >= height - 100) {
        theY = theY - random(100, 200);
        console.log(theY);
      } else {
        theY = theY;
      }
      curveVertex((x += length / kdates.length), theY);
      //store positions in kdates array
      k.x = x;
      k.y = theY;
    }
  }
  curveVertex(x, y);
  endShape();
  noStroke();
  // draw squares
  for (const k of kdates) {
    if (k.type === "performance") {
      fill("yellow");
    } else if (k.type === "music") {
      fill("blue");
    } else if (k.type === "music-video") {
      fill("magenta");
    } else if (k.type === "empty") {
      noFill();
    } else if (k.type === "future") {
      fill(50, 205, 50);
    } else {
      fill("black");
    }
    rectMode(CENTER);
    if (k.type !== "year") {
      rect(k.x, k.y, kw, kh);
    } else if (k.type === "year") {
      fill(50);
      textFont("Major Mono Display");
      textAlign(LEFT);
      textSize(txtSize);
      text(k.write, k.x, k.y);
    }
  }

  // Draw the line once and stop
  noLoop();
  
}


