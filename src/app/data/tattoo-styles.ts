export interface TattooStyle {
  id: string;
  svSlug: string;
  enSlug: string;
  sv: string;
  en: string;
  svIntro: string;
  enIntro: string;
  svProcess: string;
  enProcess: string;
  terms: string[];
}

// Curated from the actual portfolio terms. No stock or AI-generated photographs.
export const TATTOO_STYLES: TattooStyle[] = [
  {id:'japanese',svSlug:'japansk-tatuering',enSlug:'japanese-tattoo',sv:'Japansk tatuering',en:'Japanese tattoos',
   svIntro:'Japanska och neo-japanska motiv i min portfolio omfattar drakar, tranor, pioner, sakura och Hannya-masker. Jag arbetar med tydliga konturer, rytm och kontrast så att motivet följer kroppens form.',
   enIntro:'My Japanese and neo-Japanese portfolio includes dragons, cranes, peonies, cherry blossoms and Hannya masks. I work with strong contours, rhythm and contrast so the composition follows the body.',
   svProcess:'För ett större motiv på arm, ben eller rygg: berätta vilken yta du vill täcka, om du föredrar färg eller svartgrått och vilka motiv du har i åtanke. Vi diskuterar hur delarna kan bindas samman.',
   enProcess:'For a larger arm, leg or back project, tell me the area you want to cover, whether you prefer colour or black and grey, and the subjects you have in mind. We can discuss how to connect the elements.',terms:['japanese','japansk','neo-japanese']},
  {id:'blackwork',svSlug:'blackwork-tatuering',enSlug:'blackwork-tattoo',sv:'Blackwork',en:'Blackwork tattoos',
   svIntro:'Blackwork bygger på svarta ytor, linjer och negativt utrymme. Här visar jag exempel på ornamentala mandalor, botaniska former, ormar och större grafiska kompositioner.',
   enIntro:'Blackwork uses solid black, line and negative space. These examples include ornamental mandalas, botanical forms, snakes and larger graphic compositions.',
   svProcess:'Inför ditt projekt diskuterar vi hur täta svarta partier, öppna ytor och linjernas riktning kan fungera med den valda placeringen. Skicka gärna en bild av kroppsdelen och dina referenser.',
   enProcess:'For your project, we can discuss how dense black areas, open space and line direction fit the placement. Share an image of the relevant body area and your references.',terms:['blackwork']},
  {id:'graphic',svSlug:'grafisk-tatuering',enSlug:'graphic-tattoo',sv:'Grafisk och illustrativ tatuering',en:'Graphic and illustrative tattoos',
   svIntro:'Min bakgrund inom grafisk design präglar hur jag arbetar med tatueringar. Jag kombinerar silhuetter, linjer, kontrast och illustrativa detaljer, från symboliska motiv till djur och personliga berättelser.',
   enIntro:'My background in graphic design informs my tattoo work. I combine silhouettes, line, contrast and illustrative detail, from symbolic subjects to animals and personal stories.',
   svProcess:'Berätta vad motivet betyder för dig och vilka former eller detaljer du vill ha med. Jag kan utgå från dina referenser och diskutera hur de kan bli en egen komposition för kroppen.',
   enProcess:'Tell me what the subject means to you and which shapes or details you want to include. We can use your references to discuss an original composition for the body.',terms:['graphic','grafisk','illustrative','illustrativ']},
  {id:'fine-line',svSlug:'fineline-tatuering',enSlug:'fine-line-tattoo',sv:'Fineline-tatuering',en:'Fine-line tattoos',
   svIntro:'Fineline handlar om precision och samspelet mellan tunna linjer, form och utrymme. I min portfolio finns ornamentala motiv, dotwork och detaljerade illustrationer med fint linjearbete.',
   enIntro:'Fine-line tattoos focus on precision and the relationship between thin lines, shape and space. My portfolio includes ornamental work, dotwork and detailed illustrations using fine lines.',
   svProcess:'Motivets storlek och placering påverkar vilka detaljer som fungerar. Skicka din idé och ungefärlig storlek så kan vi diskutera linjebredd, luft och läsbarhet.',
   enProcess:'The size and placement affect which details are practical. Share your idea and approximate size so we can discuss line weight, spacing and legibility.',terms:['fineline']},
  {id:'black-grey',svSlug:'svartgra-tatuering',enSlug:'black-and-grey-tattoo',sv:'Svartgrå tatuering',en:'Black and grey tattoos',
   svIntro:'Med svart och gråskala arbetar jag med valörer, skuggning och kontrast. Exemplen här spänner från djurporträtt och japanska motiv till illustrativa och ornamentala tatueringar.',
   enIntro:'In black and grey I work with tonal values, shading and contrast. The examples here range from animal portraits and Japanese motifs to illustrative and ornamental tattoos.',
   svProcess:'Vid konsultationen kan vi prata om hur mjuka övergångar eller tydliga svarta kontraster passar motivet, placeringen och den stil du söker.',
   enProcess:'During the consultation we can discuss whether soft transitions or strong black contrasts suit the motif, placement and style you are looking for.',terms:['black and grey','svartgrå','svartgrått']},
  {id:'neo-traditional',svSlug:'neo-traditionell-tatuering',enSlug:'neo-traditional-tattoo',sv:'Neo-traditionell tatuering',en:'Neo-traditional tattoos',
   svIntro:'Neo-traditionellt kombinerar tydliga konturer, stiliserade former och dekorativa detaljer. I min portfolio syns bland annat vargar, blommor och djurmotiv i både färg och mörkare uttryck.',
   enIntro:'Neo-traditional work combines bold contours, stylised forms and decorative detail. My portfolio features wolves, flowers and animal subjects in colour and darker treatments.',
   svProcess:'Fundera på vilken silhuett, färgpalett och känsla som passar ditt motiv. Vi kan anpassa kompositionen till exempelvis underarm, överarm eller lår.',
   enProcess:'Consider the silhouette, palette and mood that suit your subject. We can adapt the composition to areas such as the forearm, upper arm or thigh.',terms:['neo traditional','neo-traditionellt','neo-traditional','neo-traditionell']},
  {id:'colour',svSlug:'fargtatuering',enSlug:'colour-tattoo',sv:'Färgtatuering',en:'Colour tattoos',
   svIntro:'Färg kan lyfta ett motiv genom kontrast mellan varma och kalla toner eller genom en begränsad palett. Här finns mina egna exempel på blommor, drakar, illustrativa figurer och grafiska färgmotiv.',
   enIntro:'Colour can shape a tattoo through warm and cool contrasts or a restrained palette. These are my own examples of flowers, dragons, illustrative characters and graphic colour work.',
   svProcess:'Skicka gärna exempel på färger du tycker om och berätta om du vill ha en diskret accent eller ett mer färgstarkt motiv. Vi diskuterar uttrycket utifrån design och placering.',
   enProcess:'Share examples of colours you like and tell me whether you want a subtle accent or a more colourful piece. We can discuss the palette in relation to design and placement.',terms:['colour tattoo','färgtatuering','colour','color','färg']},
  {id:'dark-art',svSlug:'dark-art-tatuering',enSlug:'dark-art-tattoo',sv:'Dark art-tatuering',en:'Dark art tattoos',
   svIntro:'Dark art i min portfolio omfattar dödskallar, nattfjärilar, mytologiska motiv och mörka djurillustrationer. Jag arbetar med kontrast, form och ibland ornamentala detaljer för att bygga en tydlig stämning.',
   enIntro:'Dark art in my portfolio includes skulls, moths, mythological motifs and dark animal illustrations. I use contrast, shape and sometimes ornamental detail to create a distinct mood.',
   svProcess:'Berätta om du föredrar ett grafiskt, illustrativt eller mer realistiskt uttryck och hur mörkt du vill att helheten ska kännas. Placering och storlek hjälper oss att planera kompositionen.',
   enProcess:'Tell me whether you prefer a graphic, illustrative or more realistic treatment and how dark you want the overall piece to feel. Placement and size help guide the composition.',terms:['dark art']},
  {id:'anime-comic',svSlug:'anime-serie-tatuering',enSlug:'anime-comic-tattoo',sv:'Anime- och serietatuering',en:'Anime and comic tattoos',
   svIntro:'Här finns mina illustrativa motiv med inspiration från anime, manga, fantasy och serier, med exempel från både färg och svartgrått. Konturer, form och kontrast hjälper till att fånga motivets karaktär.',
   enIntro:'These are my illustrative tattoos inspired by anime, manga, fantasy and comics, in both colour and black and grey. Line, shape and contrast help capture the character of each subject.',
   svProcess:'Skicka gärna referenser på karaktären, scenen eller den visuella stil du tycker om. Berätta om du vill kombinera flera idéer i ett personligt motiv.',
   enProcess:'Share references for the character, scene or visual style you like. Tell me if you want to combine several ideas in a personal design.',terms:['anime','manga','comic','cartoon','fantasy']}
];

export function stylePath(style: TattooStyle, lang: 'sv'|'en'): string {
  return lang === 'sv' ? '/galleri/'+style.svSlug : '/en/gallery/'+style.enSlug;
}
export function matchesStyle(style: TattooStyle, terms: string[]): boolean {
  const values = new Set(terms.map(term => term.toLowerCase().trim()));
  return style.terms.some(term => values.has(term));
}
