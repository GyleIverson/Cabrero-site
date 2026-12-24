// Simple bilingual switcher for Cabrero App promo site
const translations = {
  es: {
    title: "Cabrero App",
    subtitle: "Menos caminar. Más clientes. Más ventas.",
    heroPitch: "Menos caminar.<br>Más clientes.<br>Más ventas.<br>Consigue la Cabrero App.",
    heroText: "Solo activa el seguimiento cuando sales a vender. La app registra tu ruta y horarios automáticamente. Avisamos a los bebedores cuándo y dónde sueles pasar para que te encuentren. Puedes compartir tu ubicación al minuto para que planifiquen mejor. También ves dónde están los bebedores ahora y en el pasado, para acortar tus caminatas y vender más rápido.",
    ctaDownload: "Regístrate como Tester",
    mapCaption: "Así se ve el mapa. Ves tus caminos y dónde están los bebedores.",
    howTitle: "Cómo funciona (muy simple)",
    step1: "1. Activa y listo",
    step1Text: "Enciende el seguimiento cuando sales a vender. Nosotros registramos tu camino y horarios. Tú solo vendes.",
    step2: "2. Los clientes te encuentran",
    step2Text: "Avisamos a los bebedores cuándo y dónde sueles pasar. Puedes compartir tu ubicación al minuto para que te esperen.",
    step3: "3. Se acabó la leche",
    step3Text: "Dile a la app cuando se te acaba la leche o dejas de vender por el día.",
    step4: "4. Vende más, camina menos",
    step4Text: "Ve dónde están los bebedores ahora y históricamente. Planifica rutas más cortas y vende toda la leche más rápido.",
    benefitsTitle: "¿Por qué los cabreros usan la app?",
    testimonialsTitle: "Pastores de cabras hablando sobre la aplicación",
    testimonial1: "“¡Guau! Los clientes vienen hacia mí”",
    testimonial2: "“¡Guau! Tengo muchísimos más clientes. ¡Necesito más cabras!”",
    testimonial3: "“Se me acaba la leche más rápido. ¡Voy por más cabras!”",
    testimonial4: "“Ya les conté a todos mis amigos. ¡A ellos también les encanta esta app!”",
    benefit1: "Menos caminar: los clientes te encuentran en tu ruta habitual",
    benefit2: "Vende más rápido viendo dónde están los bebedores",
    benefit3: "Control total: activa o pausa el seguimiento cuando quieras",
    benefit4: "Cero complicaciones: solo enciende la app al salir",
    footerNote: "Menos caminar. Más clientes. Más ventas.",
    footerPlay: "Estará disponible en Google Play. Únete como tester ahora.",
    termsLink: "Términos de Uso",
    privacyLink: "Política de Privacidad",
    licensingLink: "Licencia",
    merchLink: "Merch",
    merchTitle: "Merch",
    merchSubtitle: "Gorras, camisetas y stickers para cabreros.",
    merchCap: "Gorra",
    merchCapDesc: "Gorra negra con el logo y Cabrero App. Ajustable, una talla para todos.",
    merchCapPrice: "Q 80",
    merchTeePocket: "Camiseta con bolsillo",
    merchTeePocketDesc: "Frente de ambas camisetas: logo y texto en el bolsillo. Tallas S, M, L, XL, XXL.",
    merchTeePocketPrice: "Q 120",
    merchTeeLeche: "Camiseta ¿Tienes Leche?",
    merchTeeLecheDesc: "Espalda con “¿Tienes Leche? de cabra” y QR. Tallas S, M, L, XL, XXL.",
    merchTeeLechePrice: "Q 120",
    merchTeeGoat: "Camiseta GOAT MILK?",
    merchTeeGoatDesc: "Espalda con “GOAT MILK?” y QR. Tallas S, M, L, XL, XXL.",
    merchTeeGoatPrice: "Q 120",
    merchSticker: "Sticker para vasos",
    merchStickerDesc: "Pegatina ovalada con QR. Leche fresca, rica y saludable.",
    merchStickerPrice: "Q 2 c/u",
    merchCta: "Pedir por WhatsApp",
    whyBtn: "¿Por qué usar merch?",
    backHome: "← Inicio",
    howTitle: "Cómo el merch ayuda",
    howSubtitle: "La gorra, la camiseta y el sticker hacen que los clientes te encuentren más fácil.",
    howSeeYou: "Te ven de lejos",
    howSeeYouText: "La gorra y la camiseta con el logo hacen que la gente te reconozca mientras caminas. No tienen que preguntar si vendes leche — ya lo ven.",
    howScan: "Escanean y te encuentran después",
    howScanText: "El código QR en la espalda de la camiseta y en el sticker del vaso lleva a esta página. El cliente puede guardar el enlace, ver cuándo sueles pasar, y pedirte leche otra vez sin buscarte.",
    howSticker: "El sticker viaja con la leche",
    howStickerText: "Cuando le das un vaso con el sticker, el cliente se lo lleva a casa. Si le gusta, puede escanear y volver a encontrarte. Cada vaso es un recordatorio.",
    howMore: "Más clientes, menos caminar",
    howMoreText: "La gente que te ve y escanea puede volver. La gente que ve tu gorra o camiseta te encuentra en la calle. Menos tiempo buscando, más tiempo vendiendo.",
    howCta: "Ver el mapa",
    backMerch: "← Merch",
    back: "← Volver",
    faqTitle: "Preguntas frecuentes",
    faq1q: "¿Es gratis para los cabreros?",
    faq1a: "Sí. La Cabrero App es gratuita para los cabreros durante la fase de pruebas y se planea que siga siendo gratuita con opciones de publicidad.",
    faq2q: "¿Cómo funciona el seguimiento?",
    faq2a: "Solo activas el seguimiento cuando sales a vender. La app registra tu ruta y horarios. Los bebedores pueden ver cuándo y dónde sueles pasar.",
    faq3q: "¿Dónde funciona la app?",
    faq3a: "Actualmente en Ciudad de Guatemala y áreas cercanas donde hay cabreros vendiendo leche de cabra fresca."
  },
  en: {
    title: "Cabrero App",
    subtitle: "Less walking. More customers. More money.",
    heroPitch: "Less walking.<br>More customers.<br>More money.<br>Get the Cabrero App.",
    heroText: "Just turn tracking on when you go out to sell. The app automatically records your route and times. We let drinkers know when and where you usually travel so they can meet you. You can even share your location up to the minute so they can plan better. You also see where drinkers are right now and historically, so you can shorten your walks and sell out quicker.",
    ctaDownload: "Register as Tester",
    mapCaption: "This is what the map looks like. You see your paths and where the drinkers are.",
    howTitle: "How it works (very simple)",
    step1: "1. Turn on and go",
    step1Text: "Turn tracking on when you go out to sell. We record your path and times. You just sell.",
    step2: "2. Customers find you",
    step2Text: "We tell drinkers when and where you usually pass. You can share your location up to the minute so they can wait for you.",
    step3: "3. Out of milk",
    step3Text: "Tell the app when you are out of milk or stop selling for the day.",
    step4: "4. Sell more, walk less",
    step4Text: "See where drinkers are now and historically. Plan shorter routes and sell all your milk faster.",
    benefitsTitle: "Why shepherds use the app",
    testimonialsTitle: "Goat herders talking about the app",
    testimonial1: "“Wow! Customers come to me”",
    testimonial2: "“Wow! I have a lot more customers. I gotta get more goats!”",
    testimonial3: "“I’m selling out faster. I’m getting some more goats!”",
    testimonial4: "“I’ve told all my friends. They love this app too.”",
    benefit1: "Less walking: customers find you on your usual route",
    benefit2: "Sell faster by seeing where drinkers are located",
    benefit3: "Full control: turn tracking on or off whenever you want",
    benefit4: "Zero hassle: just turn the app on when you leave",
    footerNote: "Less walking. More customers. More money.",
    footerPlay: "Will be available from Google Play. Join as a tester now.",
    termsLink: "Terms of Use",
    privacyLink: "Privacy Policy",
    licensingLink: "Licensing",
    merchLink: "Merch",
    merchTitle: "Merch",
    merchSubtitle: "Caps, tees, and stickers for cabreros.",
    merchCap: "Cap",
    merchCapDesc: "Black cap with the logo and Cabrero App. Adjustable, one size fits all.",
    merchCapPrice: "Q 80",
    merchTeePocket: "Pocket tee",
    merchTeePocketDesc: "Front of both shirts: logo and text on the pocket. Sizes S, M, L, XL, XXL.",
    merchTeePocketPrice: "Q 120",
    merchTeeLeche: "¿Tienes Leche? tee",
    merchTeeLecheDesc: "Back with “¿Tienes Leche? de cabra” and QR. Sizes S, M, L, XL, XXL.",
    merchTeeLechePrice: "Q 120",
    merchTeeGoat: "GOAT MILK? tee",
    merchTeeGoatDesc: "Back with “GOAT MILK?” and QR. Sizes S, M, L, XL, XXL.",
    merchTeeGoatPrice: "Q 120",
    merchSticker: "Cup sticker",
    merchStickerDesc: "Oval sticker with QR. Fresh, rich, healthy milk.",
    merchStickerPrice: "Q 2 each",
    merchCta: "Order on WhatsApp",
    whyBtn: "Why use merchandise?",
    backHome: "← Home",
    howTitle: "How the merch helps",
    howSubtitle: "The cap, tee, and sticker make it easier for customers to find you.",
    howSeeYou: "They see you from far away",
    howSeeYouText: "The cap and tee with the logo make people recognize you while you walk. They don’t have to ask if you sell milk — they already see it.",
    howScan: "They scan and find you later",
    howScanText: "The QR on the back of the tee and on the cup sticker leads to this page. The customer can save the link, see when you usually pass, and ask for milk again without looking for you.",
    howSticker: "The sticker travels with the milk",
    howStickerText: "When you give a cup with the sticker, the customer takes it home. If they like it, they can scan and find you again. Every cup is a reminder.",
    howMore: "More customers, less walking",
    howMoreText: "People who see you and scan can come back. People who see your cap or tee find you on the street. Less time searching, more time selling.",
    howCta: "See the map",
    backMerch: "← Merch",
    back: "← Back",
    faqTitle: "Frequently asked questions",
    faq1q: "Is it free for shepherds?",
    faq1a: "Yes. Cabrero App is free for shepherds during the testing phase and is planned to stay free with advertising options.",
    faq2q: "How does tracking work?",
    faq2a: "Just turn tracking on when you go out to sell. The app records your route and times. Drinkers can see when and where you usually pass.",
    faq3q: "Where does the app work?",
    faq3a: "Currently in Guatemala City and nearby areas where shepherds sell fresh goat milk."
  }
};

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (key === 'heroPitch') {
        el.innerHTML = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem('cabrero-lang', lang);
  if (typeof window.onLangChange === 'function') {
    window.onLangChange(lang);
  }
}

document.querySelectorAll('.lang-switch button').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Init
const saved = localStorage.getItem('cabrero-lang') || 'es';
setLanguage(saved);