/**
 * Folklore: the folk deities, and the stories villages tell about them.
 *
 * Each deity has one page. A story may come to us in more than one language;
 * every version is written down as it was shared, one after the other, with
 * the story's English and Hindi beside each. Paragraphs are separated by a
 * blank line and line up one for one between the versions and translations.
 */

export interface StoryVersion {
  /** Language of this version, e.g. "Rawalti" */
  language: string;
  /** Who shared it, if they want the credit */
  sharedBy?: string;
  /** Where they shared it from, e.g. "Qwadi gaun, Mugarsanti patti" */
  from?: string;
  text: string;
}

export interface FolkStory {
  /** The places it is told in, for the "As told in …" heading */
  toldIn: string;
  versions: StoryVersion[];
  english: string;
  hindi: string;
}

export interface TemplePhoto {
  /** Path under /public */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

/** One telling of a part of the story, in the words it was shared in (blank lines part its paragraphs) */
export interface TaleTelling {
  language: string;
  text: string;
}

/** A photograph hung as a part's plate, in place of a drawing */
export interface TalePhoto extends TemplePhoto {
  /** Who it is by, or how it may be used */
  credit?: string;
}

/** A word from the tellings: how it is said, and what it means */
export interface TaleWord {
  word: string;
  say: string;
  means: string;
}

export interface TaleChapter {
  id: string;
  /** Short: it is set very large */
  title: string;
  /** A line under the title */
  sub: string;
  /** Key of the chapter's picture, in the deity's tale art */
  art?: string;
  /** Or a photograph, in place of a picture */
  photo?: TalePhoto;
  /** A line under the picture */
  caption: string;
  /** This part of the story in each language it was shared in, cut where the English is cut */
  tellings?: TaleTelling[];
  /** The English of this part: a translation of the tellings, when there are any */
  english: string[];
  words?: TaleWord[];
  /** A line from the Hindi translation, where it says more than the tellings do */
  hindiNote?: { text: string; english: string };
  /** The picture runs the full width, under the tellings set side by side */
  wide?: boolean;
}

/** The story retold in pictures: short chapters, the picture beside each */
export interface Tale {
  title: string;
  dek: string;
  chapters: TaleChapter[];
  /** After the story: how another telling has it, set apart from the story itself */
  afterword?: { title: string; paragraphs: string[]; source?: string };
}

export interface Deity {
  slug: string;
  name: string;
  /** The region the deity belongs to, e.g. "Rawain Region" */
  region: string;
  /** One line for cards, search results and link previews */
  summary: string;
  intro: string;
  facts: { label: string; value: string }[];
  photos: TemplePhoto[];
  stories: FolkStory[];
  tale?: Tale;
  /** Shown large before the story, when a story is disputed; `short` repeats it after the story */
  disclaimer?: { label: string; title: string; paragraphs: string[]; short: string };
  /** A title for the page, set large above the name (the name then reads as a line beneath it) */
  headline?: string;
  /** Search keywords, in place of the ones made from the name */
  keywords?: string[];
}

const KARN_PALANQUINS: TemplePhoto = {
  src: '/folklore/karn-maharaj/palanquins.webp',
  width: 1279,
  height: 720,
  alt: 'Two silver palanquins, carved all over with figures, rest on red velvet, hung with garlands of red and white flowers and bunches of peacock feathers, with small golden umbrellas on top. A spear and a sword lie across them, and silver carrying poles end in carved animal heads. People stand around them in a stone courtyard.',
  caption: 'Karn Maharaj and Shalya Maharaj, in their palanquins',
};

const KARN_AURA: TemplePhoto = {
  src: '/folklore/karn-maharaj/aura-devjani.webp',
  width: 720,
  height: 1347,
  alt: 'A village of wooden houses with slate roofs, some of the roofs painted blue and green, climbing a steep green hillside below a forest of deodar, with ripening paddy in the fields below.',
  caption: 'Aura (Devjani), the village of the story',
};

const KARN_PHOTO_CREDIT = 'Photograph shared with Himalaya Folk, used with permission';

export const DEITIES: Deity[] = [
  {
    slug: 'karn-maharaj',
    name: 'Karn Maharaj and Chalda Mahasu Maharaj',
    headline: 'The Battle of the Gods',
    region: 'Rawain Region',
    summary:
      'The Battle of the Gods: the story of Karn Maharaj and Chalda Mahasu Maharaj at Aura (Devjani), in Uttarkashi district of Uttarakhand, as it is told in the Rawain Region.',
    intro:
      'Karn Maharaj is the god-king of Devra, in the Singtur area near Mori, in the Rawain Region. In the local language he is called Kosar Deu, or Kanni Deu, and his charioteer-god, Shalya Maharaj, is called Posar Deu. This is the story of the day Chalda Mahasu Maharaj, the god who is always moving, came to the edge of his kingdom. Every place in it, from Devra and Mori to Aura (Devjani) and Kharsadi, is in Uttarkashi district of Uttarakhand.',
    facts: [
      { label: 'Region', value: 'Rawain Region' },
      { label: 'District', value: 'Uttarkashi, Uttarakhand' },
      { label: 'Seat', value: 'Devra, Singtur, near Mori' },
      { label: 'Also called', value: 'Kosar Deu, Kanni Deu' },
      { label: 'With him', value: 'Shalya Maharaj (Posar Deu)' },
    ],
    keywords: [
      'Karn Maharaj',
      'Karn Maharaj and Chalda Mahasu Maharaj',
      'Battle of the Gods',
      'Karn devta',
      'Kanni Deu',
      'Kosar Deu',
      'Chalda Mahasu',
      'Chalda Mahasu Maharaj',
      'Shalya Maharaj',
      'Posar Deu',
      'Devra Singtur',
      'Rawain folklore',
      'Uttarkashi folklore',
      'Uttarakhand folk deity',
      'Himalayan folklore',
    ],
    disclaimer: {
      label: 'Before you read',
      title: 'A story from this region',
      paragraphs: [
        'This is the story as it is told in this region. Not every region has the same folklore about its deity, and this is how the story goes here.',
        'We are not taking the side of any deity, and we are not here to decide anything. We are here to document the folklore of every region.',
        'If something is believed, it is folklore, and we write it down. There is no other agenda behind it, and we are not here to create any controversy.',
        'If you know another version of this story, please tell us. We want to write down every version.',
      ],
      short: 'This is one region’s telling, written down as folklore. If you know another version, tell us.',
    },
    photos: [KARN_PALANQUINS, KARN_AURA],
    tale: {
      title: 'The drums that would not play, and the sand that turned to gold',
      dek: 'Chalda Mahasu, the god who is always moving, comes to the edge of Karn Maharaj’s kingdom. The drums fall silent, a contest of riches is set, and the river’s sand is winnowed into gold.',
      chapters: [
        {
          id: 'two-god-kings',
          title: 'Two god-kings',
          sub: 'Karn of Devra, and Chalda Mahasu, who is always moving',
          photo: { ...KARN_PALANQUINS, credit: KARN_PHOTO_CREDIT },
          caption: 'Karn Maharaj and Shalya Maharaj, in their palanquins',
          wide: true,
          tellings: [
            {
              language: 'Hindi',
              text: `राजा कर्ण: महाभारत युद्ध के बाद कर्ण रवाईं (मोरी के पास सिंगतूर क्षेत्र) के देवरा में एक सात्विक,न्यायप्रिय देव-राजा के रूप में स्थापित हुए। उनके साथ उनके सारथी-देवता शल्य महाराज और स्थानीय प्रजा की अटूट निष्ठा जुड़ी हुई है।

चालदा महासू: कश्मीर से आए चार महासू भाइयों में सबसे छोटे चालदा महासू ("चलने वाले") का कोई एक स्थायी मंदिर नहीं है। वे पालकी (चाल) में बैठकर जौनसार-बावर, हिमाचल और रवाईं के क्षेत्रों में निरंतर भ्रमण करते रहते हैं और अपने राज्य व प्रभाव क्षेत्र का विस्तार करते हैं।`,
            },
          ],
          english: [
            'Raja Karn: after the Mahabharata war, Karn came to be enshrined at Devra, in Rawain (the Singtur area, near Mori), as a pure and just god-king. With him are his charioteer-god, Shalya Maharaj, and the unbroken loyalty of the local people.',
            'Chalda Mahasu: the youngest of the four Mahasu brothers who came from Kashmir, Chalda Mahasu (“the one who moves”) has no one fixed temple. Seated in his palanquin, his chaal, he travels on and on through Jaunsar-Bawar, Himachal and Rawain, widening his kingdom and his reach.',
          ],
          words: [
            { word: 'चालदा', say: 'Chalda', means: 'the one who moves' },
          ],
        },
        {
          id: 'the-border',
          title: 'The border',
          sub: 'Chalda Mahasu comes to Aura (Devjani)',
          photo: { ...KARN_AURA, credit: KARN_PHOTO_CREDIT },
          caption: 'Aura (Devjani), the village of the story',
          tellings: [
            { language: 'Parvati', text: 'अक चोटा जऽ चालदा मासू आपडो़ क्षेत्र बिसतार करणे ले औरा(देवजानी) गडुगाड़ पट्टी की बीला आशो ,जो कन्नी राजा की जाग ती, ज करणेई भेद पायो त तेसकी मासू हारी लडाई फूटी।' },
            { language: 'Hindi', text: 'अपने राज्य की सीमा बढ़ाने के उद्देश्य से चालदा महासू अपने दल-बल के साथ गडूगाड़ पट्टी स्थित औरा(देवजानी) गांव में प्रवेश कर जाते हैं, जो राजा कर्ण के राज्य की सीमा थी। जब राजा कर्ण को इसकी सूचना मिलती है तो वे चालदा महासू के साथ युद्ध के लिए तैयार हो जाते हैं।' },
          ],
          english: [
            'To widen the borders of his kingdom, Chalda Mahasu, with all his followers, came into the village of Aura (Devjani) in Gadugaad patti, which was the border of Raja Karn’s kingdom. When Raja Karn heard of it, he made ready for war with Chalda Mahasu.',
          ],
          words: [
            { word: 'कन्नी राजा', say: 'Kanni Raja', means: 'Raja Karn' },
          ],
        },
        {
          id: 'the-drums',
          title: 'The drums',
          sub: 'Ghosts, from the bhoot obri',
          art: 'drums',
          caption: 'Morning at Aura, and drums too heavy to lift',
          tellings: [
            { language: 'Parvati', text: 'रात्ते परबाती की बेर आशीऐ ती,कन्नी राजाई आपडी परबाती लाई लुई आपु चालदा कऽ ढोल बाजे रणशि्गी करनालीउ उंदऽ भूत ओबर्या(जेईचे भूत रोऐ बानी के थोंइऐ) पोडे के भूत देए भऽरी। चालदा कऽ ढोल बाजे गोरकऽ रऽऐ बाज़ी जो  ढाकिउ के उबेई ना टिपिऐण। मोडीयां की ज उबे टिप्पी गाले त पु से गाजे-बाजे पोडेई ना बोजेण। चालदा लऽरी के करणा ले गणऽ कि तू से बोलु ढंडवा देउ जुणी मेरे बाजेई देई ठप्प करी।' },
            { language: 'Hindi', text: 'प्रातः प्रभाती(सुबह की पुजा) का समय हो रहा था और कर्ण की प्रभाती लग गई पर कर्ण ने भूत ओबरी(जहाँ भूत कैद करे होते है) से चालदा महासू के ढोल नगाड़े करनाल आदि सभी वाद्य यंत्रों में भूत भर दिए जीस कारण वे भारी हो गये और चालदा महासू कि प्रभाती लगने के दौरान ढंग से बज नहीं सके। चालदा महासू क्रोधित होकर कर्ण को ढांडवा देउ(जादू टोने करने वाला) कहते हैं कि इसने तो मेरे ढोल ही बंद करा दिए।' },
          ],
          english: [
            'It was nearly time for the prabhati, the morning puja. Karn’s prabhati was played, but then, from the bhoot obri, where the ghosts are kept locked up, Karn filled all of Chalda Mahasu’s instruments, the dhol, the nagade, the karnal and the rest, with ghosts. They grew so heavy that when it was time for Chalda Mahasu’s prabhati, they could not be played as they should.',
            'Chalda Mahasu, in anger, called Karn a Dhandwa Deu, a god who works black magic: “He has stopped my very drums!”',
          ],
          words: [
            { word: 'परबाती', say: 'parbaati', means: 'the prabhati, the morning puja' },
            { word: 'भूत ओबर्या', say: 'bhoot obrya', means: 'the bhoot obri, where the ghosts are kept' },
            { word: 'ढंडवा देउ', say: 'dhandwa deu', means: 'a god who works black magic' },
          ],
        },
        {
          id: 'gold-and-silver',
          title: 'Gold and silver',
          sub: '“Whoever has more will win.”',
          art: 'wealth',
          caption: 'Drums of gold and silver, and a tent set with pearls',
          tellings: [
            { language: 'Parvati', text: 'त राजा करण गणऽ मासू हारी कि बोलु जेस हागऽ चोउ सूनो रूपो हऽलो सोई जीतिएलो। मासू,जेस हागऽ सूनो रूपो की कोई टूट नो ती अर जेसले गऽणेई की ऐसके तऽमु पारा पु हीरऽ मोती र ते जुंडिए, ख़ुश होई गोई कि हाउ जीतिउलो करणा हागऽ कीछा नोती।' },
            { language: 'Hindi', text: 'फिर राजा कर्ण ने चालदा महासू से कहा कि जिसके पास ज्यादा सोना चांदी होगा वो जितेगा। चालदा महासू, जिनके पास माना जाता है कि धन संपत्ति की कोई कमी नहीं थी उनके ढोल नगाड़े सब सोने चांदी के थे उनके तंबू पर हीरे मोती लगे होते थे, ख़ुश हो गये।' },
          ],
          english: [
            'Then Raja Karn said to Chalda Mahasu: whoever has more gold and silver will win.',
            'Chalda Mahasu was pleased. It is said he never wanted for riches: his dhol and nagade were all of gold and silver, and his tent was set with diamonds and pearls.',
          ],
        },
        {
          id: 'the-sand',
          title: 'The sand',
          sub: 'Carried up from the Tons, at Mana Tok',
          art: 'sand',
          caption: 'The khunds, bringing the river’s sand',
          tellings: [
            {
              language: 'Parvati',
              text: `ऐकी पोशऽ शिकतूरी मोरे डऽरी कि का सऽ आमु हागऽ, लाई करणेई तिउ हारी कि ऐई मेरे दश/शौउ शिकतूरिओ कोले अऽलाई-मऽलाई तुमे,ऐशो कऽरो चारू तोकु के खूंदू ठाडे उठिओ अर मोरी के मान्ना की बालू देओ मु हांगऽ ले आणी।

नऽशे से चारा खूंद टिप्पे खलडऽ पारा बालू, चॏ चॏ भऽरे देई चॏडडेक सूनो बाजेलो, गिन्यो सो बालू देवजानी पोडो।`,
            },
            {
              language: 'Hindi',
              text: `वहीं दूसरी ओर कर्ण की जनता शिगंतूर घाटी के लोग भयभीत हो गए कि हमारे पास कुछ नहीं है हम हार जाएंगे। राजा कर्ण अपनी जनता को चिंता न करने को कहते हैं। वे शिंगतूर के खूंदो को माना तोक(मोरी के पास जगह) से टोंस नदी की बजरी लाने को कहते हैं।

सभी लोग बजरी औरा(देवजानी) पहुंचा देते हैं।`,
            },
          ],
          english: [
            'On the other side, Karn’s people, the people of the Singtur valley, were afraid: “We have nothing. We will lose.” Raja Karn told his people not to worry. He asked the khunds of Singtur to bring sand from the Tons river, from Mana Tok, near Mori.',
            'Together, they carried the sand to Aura (Devjani).',
          ],
          words: [
            { word: 'खूंद', say: 'khund', means: 'a clan, of the god’s own people' },
            { word: 'बालू', say: 'baalu', means: 'sand' },
          ],
        },
        {
          id: 'into-gold',
          title: 'Into gold',
          sub: 'Winnowed in a shuppa',
          art: 'winnow',
          caption: 'The sand, falling from the shuppa as gold',
          wide: true,
          tellings: [
            { language: 'Parvati', text: 'ओगोणी मासूऐ आणो आपडो सूनो अर थऽयो आगाशी पछोणी करणेई पु लाए दुई शूप्पे अक आर्या भाटी अक पार्या भाटी तेस बालू पूणणे ले,शूप्पा माथा दिशऽ सो बालू अर तेसके धंन्नी खोतींदू तेस बालू को सूनो नऽ बाज़ी। ऐचोडो़ सूनो बाज़यो कि उंदी सईनी सेरांई ताई उजा के चिलकाई उठी।' },
            { language: 'Hindi', text: 'कॉम्पिटिशन शूरू होता है, चालदा महासू अपना सारा सोना चांदी सामने रखते हैं, दूसरी ओर कर्ण अपनी मंगाई बजरी (शूप्पै से पूणने) को कहते हैं, बजरी शूप्पै से नीचे गीरते ही सोने चांदी में परीवर्तीत हो जाता। वह सोना इतना ज्यादा था कि पुरा क्षेत्र चमक उठा।' },
          ],
          english: [
            'The contest began. Chalda Mahasu laid all his gold and silver out before everyone. Karn, for his part, had the sand he had sent for winnowed in a shuppa, and as the sand fell from the shuppa, it turned to gold and silver.',
            'There was so much gold that the whole area shone.',
          ],
          words: [{ word: 'शूप्पा', say: 'shuppa', means: 'a winnowing basket' }],
        },
        {
          id: 'daan',
          title: 'Daan',
          sub: '“No one goes back from me empty-handed.”',
          art: 'gift',
          caption: 'Kharsadi, given as daan',
          tellings: [
            { language: 'Parvati', text: 'कन्नी राजा जीती मरो अर ऐशो गऽणी चालदा मासू हारी कि मेरऽ दारा आगाशी तू आंईओ तांउ रित्या ना भेजी शकदो हांउ,त देई दानी राजा करणेई खऽसाडी़ डेउढोखरी दान चालदा मासू ले।' },
            { language: 'Hindi', text: 'कर्ण की जीत होती है और चालदा महासू से कहते हैं कि मेरे पास से कोई खाली हाथ लौटकर नहीं जाता, तो वे गडुगाड़ पट्टी का एक गांव ,खरसाडी़, चालदा महासू को दान में दे दिते है।' },
          ],
          english: [
            'Karn won. And he said to Chalda Mahasu, “No one goes back from me empty-handed.” So he gave Chalda Mahasu a village of Gadugaad patti, Kharsadi, as daan.',
          ],
          words: [
            { word: 'दान', say: 'daan', means: 'a gift given freely, as a duty' },
            { word: 'रित्या', say: 'ritya', means: 'empty-handed' },
          ],
        },
      ],
      afterword: {
        title: 'Another telling',
        paragraphs: [
          'The story above is how the people of the region tell it today. A ballad from these valleys, written down in a book about them, tells it a little differently.',
          'In the ballad, it is a Rajput of Dyojani (Devjani), Bagadu Audyan, who goes to Raja Karn for help: he cannot see how the village will feed the god’s great following, this year and every year after. Karn will not let Shalya fight, for he has given his word, “no winner, no loser,” but he lets him deal with the drums. So Shalya goes down to Mana, now Mori, and along the river to the cremation ground at Naitwar, where the ghosts live, and brings back eighteen ghosts, one for each of Chalda Mahasu’s eighteen drums. Chalda Mahasu’s priests cannot even lift them.',
          'The same book notes that Chalda Mahasu’s own musicians sing a version of their own, in which Chalda Mahasu is the hero and Raja Karn his rival.',
        ],
        source: 'From the book In the Valley of the Kauravas, retold here in short. The story above stays as the people of the region tell it.',
      },
    },
    stories: [
      {
        toldIn: 'the Rawain Region',
        versions: [
          {
            language: 'Parvati',
            text: `अक चोटा जऽ चालदा मासू आपडो़ क्षेत्र बिसतार करणे ले औरा(देवजानी) गडुगाड़ पट्टी की बीला आशो ,जो कन्नी राजा की जाग ती, ज करणेई भेद पायो त तेसकी मासू हारी लडाई फूटी। रात्ते परबाती की बेर आशीऐ ती,कन्नी राजाई आपडी परबाती लाई लुई आपु चालदा कऽ ढोल बाजे रणशि्गी करनालीउ उंदऽ भूत ओबर्या(जेईचे भूत रोऐ बानी के थोंइऐ) पोडे के भूत देए भऽरी। चालदा कऽ ढोल बाजे गोरकऽ रऽऐ बाज़ी जो  ढाकिउ के उबेई ना टिपिऐण। मोडीयां की ज उबे टिप्पी गाले त पु से गाजे-बाजे पोडेई ना बोजेण। चालदा लऽरी के करणा ले गणऽ कि तू से बोलु ढंडवा देउ जुणी मेरे बाजेई देई ठप्प करी।

त राजा करण गणऽ मासू हारी कि बोलु जेस हागऽ चोउ सूनो रूपो हऽलो सोई जीतिएलो। मासू,जेस हागऽ सूनो रूपो की कोई टूट नो ती अर जेसले गऽणेई की ऐसके तऽमु पारा पु हीरऽ मोती र ते जुंडिए, ख़ुश होई गोई कि हाउ जीतिउलो करणा हागऽ कीछा नोती। ऐकी पोशऽ शिकतूरी मोरे डऽरी कि का सऽ आमु हागऽ, लाई करणेई तिउ हारी कि ऐई मेरे दश/शौउ शिकतूरिओ कोले अऽलाई-मऽलाई तुमे,ऐशो कऽरो चारू तोकु के खूंदू ठाडे उठिओ अर मोरी के मान्ना की बालू देओ मु हांगऽ ले आणी।

नऽशे से चारा खूंद टिप्पे खलडऽ पारा बालू, चॏ चॏ भऽरे देई चॏडडेक सूनो बाजेलो, गिन्यो सो बालू देवजानी पोडो। ओगोणी मासूऐ आणो आपडो सूनो अर थऽयो आगाशी पछोणी करणेई पु लाए दुई शूप्पे अक आर्या भाटी अक पार्या भाटी तेस बालू पूणणे ले,शूप्पा माथा दिशऽ सो बालू अर तेसके धंन्नी खोतींदू तेस बालू को सूनो नऽ बाज़ी। ऐचोडो़ सूनो बाज़यो कि उंदी सईनी सेरांई ताई उजा के चिलकाई उठी। कन्नी राजा जीती मरो अर ऐशो गऽणी चालदा मासू हारी कि मेरऽ दारा आगाशी तू आंईओ तांउ रित्या ना भेजी शकदो हांउ,त देई दानी राजा करणेई खऽसाडी़ डेउढोखरी दान चालदा मासू ले।`,
          },
        ],
        english: `To widen the borders of his kingdom, Chalda Mahasu, with all his followers, came into the village of Aura (Devjani) in Gadugaad patti, which was the border of Raja Karn’s kingdom. When Raja Karn heard of it, he made ready for war with Chalda Mahasu. It was nearly time for the prabhati, the morning puja. Karn’s prabhati was played, but then, from the bhoot obri, where the ghosts are kept locked up, Karn filled all of Chalda Mahasu’s instruments, the dhol, the nagade, the karnal and the rest, with ghosts. They grew so heavy that when it was time for Chalda Mahasu’s prabhati, they could not be played as they should. Chalda Mahasu, in anger, called Karn a Dhandwa Deu, a god who works black magic: “He has stopped my very drums!”

Then Raja Karn said to Chalda Mahasu: whoever has more gold and silver will win. Chalda Mahasu was pleased. It is said he never wanted for riches: his dhol and nagade were all of gold and silver, and his tent was set with diamonds and pearls. On the other side, Karn’s people, the people of the Singtur valley, were afraid: “We have nothing. We will lose.” Raja Karn told his people not to worry. He asked the khunds of Singtur to bring sand from the Tons river, from Mana Tok, near Mori.

Together, they carried the sand to Aura (Devjani). The contest began. Chalda Mahasu laid all his gold and silver out before everyone. Karn, for his part, had the sand he had sent for winnowed in a shuppa, and as the sand fell from the shuppa, it turned to gold and silver. There was so much gold that the whole area shone. Karn won. And he said to Chalda Mahasu, “No one goes back from me empty-handed.” So he gave Chalda Mahasu a village of Gadugaad patti, Kharsadi, as daan.`,
        hindi: `अपने राज्य की सीमा बढ़ाने के उद्देश्य से चालदा महासू अपने दल-बल के साथ गडूगाड़ पट्टी स्थित औरा(देवजानी) गांव में प्रवेश कर जाते हैं, जो राजा कर्ण के राज्य की सीमा थी। जब राजा कर्ण को इसकी सूचना मिलती है तो वे चालदा महासू के साथ युद्ध के लिए तैयार हो जाते हैं। प्रातः प्रभाती(सुबह की पुजा) का समय हो रहा था और कर्ण की प्रभाती लग गई पर कर्ण ने भूत ओबरी(जहाँ भूत कैद करे होते है) से चालदा महासू के ढोल नगाड़े करनाल आदि सभी वाद्य यंत्रों में भूत भर दिए जीस कारण वे भारी हो गये और चालदा महासू कि प्रभाती लगने के दौरान ढंग से बज नहीं सके। चालदा महासू क्रोधित होकर कर्ण को ढांडवा देउ(जादू टोने करने वाला) कहते हैं कि इसने तो मेरे ढोल ही बंद करा दिए।

फिर राजा कर्ण ने चालदा महासू से कहा कि जिसके पास ज्यादा सोना चांदी होगा वो जितेगा। चालदा महासू, जिनके पास माना जाता है कि धन संपत्ति की कोई कमी नहीं थी उनके ढोल नगाड़े सब सोने चांदी के थे उनके तंबू पर हीरे मोती लगे होते थे, ख़ुश हो गये। वहीं दूसरी ओर कर्ण की जनता शिगंतूर घाटी के लोग भयभीत हो गए कि हमारे पास कुछ नहीं है हम हार जाएंगे। राजा कर्ण अपनी जनता को चिंता न करने को कहते हैं। वे शिंगतूर के खूंदो को माना तोक(मोरी के पास जगह) से टोंस नदी की बजरी लाने को कहते हैं।

सभी लोग बजरी औरा(देवजानी) पहुंचा देते हैं। कॉम्पिटिशन शूरू होता है, चालदा महासू अपना सारा सोना चांदी सामने रखते हैं, दूसरी ओर कर्ण अपनी मंगाई बजरी (शूप्पै से पूणने) को कहते हैं, बजरी शूप्पै से नीचे गीरते ही सोने चांदी में परीवर्तीत हो जाता। वह सोना इतना ज्यादा था कि पुरा क्षेत्र चमक उठा। कर्ण की जीत होती है और चालदा महासू से कहते हैं कि मेरे पास से कोई खाली हाथ लौटकर नहीं जाता, तो वे गडुगाड़ पट्टी का एक गांव ,खरसाडी़, चालदा महासू को दान में दे दिते है।`,
      },
    ],
  },
  {
    slug: 'pokhu-veer',
    name: 'Pokhu Veer',
    region: 'Rawain Region',
    summary:
      'The god of justice of Naitwar, in the Rawain Region, and the story of the Brahmin who went up the ridge in a boy’s place.',
    intro:
      'Pokhu Veer is worshipped at the ancient Pokhu Devta Temple in Naitwar village, in Uttarkashi district, Uttarakhand, and is revered as the god of justice. He shows his face to no one: nobody is allowed to see him, not even his priest.',
    facts: [
      { label: 'Region', value: 'Rawain Region' },
      { label: 'Temple', value: 'Naitwar, Uttarkashi' },
      { label: 'Revered as', value: 'The god of justice' },
    ],
    photos: [
      {
        src: '/folklore/pokhu-veer/temple-door.webp',
        width: 720,
        height: 1123,
        alt: 'The arched doorway of the Pokhu Devta Temple, painted red, green and gold, with two brass bells hanging in it and a lion statue beside it.',
        caption: 'The doorway, with its bells',
      },
      {
        src: '/folklore/pokhu-veer/temple-roof.webp',
        width: 720,
        height: 1102,
        alt: 'The golden tower and carved wooden eaves of the Pokhu Devta Temple, with a fringe of golden wooden pendants and a forested hill behind.',
        caption: 'The tower and the golden eaves',
      },
      {
        src: '/folklore/pokhu-veer/temple-courtyard.webp',
        width: 720,
        height: 1278,
        alt: 'The Pokhu Devta Temple in its stone courtyard at Naitwar, below a forested hill, with lion statues on either side of the door.',
        caption: 'The temple at Naitwar',
      },
    ],
    tale: {
      title: 'The demon, the guest, and the god nobody sees',
      dek: 'A demon who took a life from every house in turn, a guest who went up the ridge in a boy’s place, and the god of justice whose face no one is allowed to see.',
      chapters: [
        {
          id: 'the-demon',
          title: 'The turns',
          sub: 'A turn for every house',
          art: 'ridge',
          caption: 'The ridge above the village, at night',
          tellings: [
            { language: 'Rawalti', text: 'पोखू बीर एक दंइत तु जु माणछू की बलि गीदातु। त गां पोड़ो बारी रऽ ती लागीं,जेई दिना जेईके बारी हऽ ती तेई आपड़े दारका बीड़ऽ एक झणो बली ले देणु जातु।' },
            { language: 'Parvati', text: 'पोखू बीर एक दंइत तो जो मानशू की बलि गीनऽतो। त गां पोडी बारी रऽ ती लागीऐं,जेस दुसा जेसके बारी हऽ ती तेस आपडे दारा हागेई अक झणो बली ले देणो जातो ।' },
          ],
          english: [
            'Pokhu Veer was a demon who took human sacrifice. The villages took turns, and on the day it was a family’s turn, they had to give one person from their own household as the sacrifice.',
          ],
          words: [{ word: 'बारी', say: 'baari', means: 'a turn' }],
        },
        {
          id: 'the-guest',
          title: 'The guest',
          sub: 'Whose turn it was',
          art: 'sorrow',
          caption: 'Lamp-light, and a family in sorrow',
          tellings: [
            { language: 'Rawalti', text: 'एक दूसोड़्या गुंदियाट गां(पुरोउ) कु एक बामोण नईटाडी नौ,जेईका दारकऽ सु पाहूणा तू नऽयू थईना तिउकी बारी ती। ज सु तेखा पउची तिणी देक्यो कि दारकऽ पुंडा कुटुमदारी साम्म लुडमुडाई ती अर जेईकी बली नऽणी ती तेईकी बुया रूणी ती बेसीं। ज बामणेइ सादी त मोडियां की बताणु पडु।' },
            { language: 'Parvati', text: 'अक दुसा गुंदियाट गां(पुरोउ) को अक बामोण नईटाडी नयो,जेस दारकऽ सो नयो तोउसऽ तिउकी बारी ती। ज सो तेइचे पउचो तिणी देक्यो कि दारकऽ पोडो बादया कुटुमदारी उंदराडिऐ ती अर जेसकी बली नऽणी ती तेसकी बुया लेरदी ती बोशीऐ। ज बामणेइ सादो त मोडियां की बताणो पऽडो।' },
          ],
          english: [
            'Once, a Brahmin from Gundiyat village (Purola) went to Naitwar to visit relatives, and the house he stayed in was the one whose turn it was. When he got there, he saw the whole family in sorrow, and the mother of the son who was to be given sat weeping. The Brahmin asked what had happened. At first they would not say, but when he pressed them, they told him.',
          ],
          words: [
            { word: 'नईटाडी', say: 'Naitadi', means: 'Naitwar' },
            { word: 'बामोण', say: 'baamon', means: 'a Brahmin' },
            { word: 'बुया', say: 'buya', means: 'mother' },
          ],
        },
        {
          id: 'the-seeds',
          title: 'Mustard seed',
          sub: '“I will go in your son’s place.”',
          art: 'seeds',
          caption: 'Mustard seed, and nothing else',
          tellings: [
            { language: 'Rawalti', text: 'त बामणेई लाई मुई नउनु तेरे बेऽटा की जागा ले, त नऽई हऽयो सु बामोण हातोंदी लाया क दाणऽ गडाई किन।' },
            { language: 'Parvati', text: 'त बामणेई गणी हांउ नऽशु स तेरे बऽटा की जागा ले, त नऽई हऽयो सो बामोण हातोंदा लाया क दाणऽ गीनी के।' },
          ],
          english: ['Then the Brahmin said, “I will go in your son’s place.” And he set off, taking mustard seeds in his hand.'],
          words: [{ word: 'लाया क दाणऽ', say: 'laaya ka daana', means: 'mustard seeds' }],
        },
        {
          id: 'the-ridge',
          title: 'The ridge',
          sub: 'Bound, where he stood',
          art: 'binding',
          caption: 'On the ridge: the seeds, and the binding',
          wide: true,
          tellings: [
            { language: 'Rawalti', text: 'जण्या सु धारा माथा पउचऽ ओईचा धारा पोड़ा पोखू बीर जा आयी तऽ बामोणेई तेई बानी दिं …' },
            { language: 'Parvati', text: 'जशयाई सो धारा माथा पउचो आगाशी के पोखू बीर आश्यो बामणेई तेस तेईची बानी मारो …' },
          ],
          english: ['When he reached the top of the ridge, Pokhu Veer came at him from the mountain across, but the Brahmin bound him there.'],
          words: [{ word: 'धार', say: 'dhaar', means: 'a mountain ridge' }],
          hindiNote: {
            text: 'बामण अपने तंत्र से पोखू वीर को वहीं बाँध देता है।',
            english: 'The Brahmin binds Pokhu Veer there, with his tantra.',
          },
        },
        {
          id: 'the-promise',
          title: 'Two promises',
          sub: 'And a word given in return',
          art: 'promise',
          caption: 'Bound, at first light',
          tellings: [
            { language: 'Rawalti', text: '… अर बचन मंगा लडायो तेईके कि ऐती पाछा तू मानशू कि बली ना गडालु, पोखू बीरऽ बचन दी पा कऽरी, आगु किन भाउ कोईकी बली ना गीदालु जु गलत हऽलो तेईकी गीदाई पा करऽलू' },
            { language: 'Parvati', text: '… अर बचन मंगा लडायो तेसके कि ऐती पाछा तू मानशू कि बली ना गीनऽलो, पोखू हागऽ ऐशो बचन पू देयो कि आगु के भाउ कासयुं कि बली ना गीलऽलो जो गलत हऽलो तेसीकी गीनी सकऽलो।' },
          ],
          english: [
            'He made Pokhu Veer promise that from then on he would never take a human sacrifice. And in return, the Brahmin gave Pokhu Veer his word: in the times to come, those who do wrong, them he could take.',
          ],
          words: [{ word: 'बचन', say: 'bachan', means: 'a promise, one’s word' }],
        },
        {
          id: 'the-god',
          title: 'Today',
          sub: 'The god nobody sees',
          art: 'temple',
          caption: 'The door at Naitwar',
          english: [
            'Today Pokhu Veer is worshipped at the old Pokhu Devta Temple in Naitwar, and revered as the god of justice.',
            'He shows his face to no one. Nobody is allowed to see him, not even his priest.',
            'So his face is nowhere on this page. We have drawn the story, but never him: in these pictures he is only a storm, and eyes in the dark.',
          ],
        },
      ],
    },
    stories: [
      {
        toldIn: 'Qwadi gaun, Mugarsanti patti, and Gadugaad patti',
        versions: [
          {
            language: 'Rawalti',
            sharedBy: 'Rishabh Chauhan',
            from: 'Qwadi gaun, Mugarsanti patti, Uttarkashi',
            text: `पोखू बीर एक दंइत तु जु माणछू की बलि गीदातु। त गां पोड़ो बारी रऽ ती लागीं,जेई दिना जेईके बारी हऽ ती तेई आपड़े दारका बीड़ऽ एक झणो बली ले देणु जातु।

एक दूसोड़्या गुंदियाट गां(पुरोउ) कु एक बामोण नईटाडी नौ,जेईका दारकऽ सु पाहूणा तू नऽयू थईना तिउकी बारी ती। ज सु तेखा पउची तिणी देक्यो कि दारकऽ पुंडा कुटुमदारी साम्म लुडमुडाई ती अर जेईकी बली नऽणी ती तेईकी बुया रूणी ती बेसीं। ज बामणेइ सादी त मोडियां की बताणु पडु।

त बामणेई लाई मुई नउनु तेरे बेऽटा की जागा ले, त नऽई हऽयो सु बामोण हातोंदी लाया क दाणऽ गडाई किन। जण्या सु धारा माथा पउचऽ ओईचा धारा पोड़ा पोखू बीर जा आयी तऽ बामोणेई तेई बानी दिं अर बचन मंगा लडायो तेईके कि ऐती पाछा तू मानशू कि बली ना गडालु, पोखू बीरऽ बचन दी पा कऽरी, आगु किन भाउ कोईकी बली ना गीदालु जु गलत हऽलो तेईकी गीदाई पा करऽलू`,
          },
          {
            language: 'Parvati',
            sharedBy: 'Nikhil Negi',
            from: 'Gadugaad patti, Uttarkashi',
            text: `पोखू बीर एक दंइत तो जो मानशू की बलि गीनऽतो। त गां पोडी बारी रऽ ती लागीऐं,जेस दुसा जेसके बारी हऽ ती तेस आपडे दारा हागेई अक झणो बली ले देणो जातो ।

अक दुसा गुंदियाट गां(पुरोउ) को अक बामोण नईटाडी नयो,जेस दारकऽ सो नयो तोउसऽ तिउकी बारी ती। ज सो तेइचे पउचो तिणी देक्यो कि दारकऽ पोडो बादया कुटुमदारी उंदराडिऐ ती अर जेसकी बली नऽणी ती तेसकी बुया लेरदी ती बोशीऐ। ज बामणेइ सादो त मोडियां की बताणो पऽडो।

त बामणेई गणी हांउ नऽशु स तेरे बऽटा की जागा ले, त नऽई हऽयो सो बामोण हातोंदा लाया क दाणऽ गीनी के। जशयाई सो धारा माथा पउचो  आगाशी के पोखू बीर आश्यो बामणेई तेस तेईची बानी मारो अर बचन मंगा लडायो तेसके कि ऐती पाछा तू मानशू कि बली ना गीनऽलो, पोखू हागऽ ऐशो बचन पू देयो कि आगु के भाउ कासयुं कि बली ना गीलऽलो जो गलत हऽलो तेसीकी गीनी सकऽलो।`,
          },
        ],
        english: `Pokhu Veer was a demon who took human sacrifice. The villages took turns, and on the day it was a family's turn, they had to give one person from their own household as the sacrifice.

Once, a Brahmin from Gundiyat village (Purola) went to Naitwar to visit relatives, and the house he stayed in was the one whose turn it was. When he got there, he saw the whole family in sorrow, and the mother of the son who was to be given sat weeping. The Brahmin asked what had happened. At first they would not say, but when he pressed them, they told him.

Then the Brahmin said, “I will go in your son’s place.” And he set off, taking mustard seeds in his hand. When he reached the top of the ridge, Pokhu Veer came at him from the mountain across, but the Brahmin bound him there. He made Pokhu Veer promise that from then on he would never take a human sacrifice. And in return, the Brahmin gave Pokhu Veer his word: in the times to come, those who do wrong, them he could take.`,
        hindi: `पोखू वीर एक दैत्य थे और मानव बलि खाते थे। तो आसपास के गाँवों में बारी लगती थी और जिस दिन जिस परिवार की बारी होती, उस दिन उसे पोखू वीर को अपने परिवार का एक इंसान देना पड़ता था।

एक बार गुंदियाट गाँव (पुरोला) से एक बामण रिश्तेदारी में नैटवाड़ जाता है, तो जिस घर में वो रुका, उस दिन उस घर की बारी थी। तो जब वो जाता है, तो परिवार के लोग उदास थे और जिस लड़के को देना था, उसकी माँ रो रही थी। तो बामण पूछता है कि क्या हुआ, तो वो पहले बताते नहीं, पर ज़ोर देने पर वो बता देते कि क्या बात है।

फिर बामण बोलता है कि तुम्हारे लड़के की जगह मैं जाऊँगा और बामण कुछ सरसों के दाने लेके चल देता है। जब वो ऊपर धार पे पहुँचता है, तो सामने पहाड़ से पोखू वीर आता है, पर बामण अपने तंत्र से पोखू वीर को वहीं बाँध देता है और उससे वचन लेता है कि तू आज के बाद ये इंसान की बलि नहीं लेगा और पोखू वीर को वचन देता है कि आगे जाके जो गलत इंसान होगा, तू उनकी बलि ले पाएगा।`,
      },
    ],
  },
];

export function getDeity(slug: string): Deity | undefined {
  return DEITIES.find((d) => d.slug === slug);
}

/** Every language a deity's stories are told in, in order */
export function languagesOf(deity: Deity): string[] {
  return [...new Set(deity.stories.flatMap((s) => s.versions.map((v) => v.language)))];
}
