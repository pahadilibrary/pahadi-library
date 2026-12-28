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

export interface Deity {
  slug: string;
  name: string;
  valley: string;
  /** One line for cards, search results and link previews */
  summary: string;
  intro: string;
  facts: { label: string; value: string }[];
  photos: TemplePhoto[];
  stories: FolkStory[];
}

export const DEITIES: Deity[] = [
  {
    slug: 'pokhu-veer',
    name: 'Pokhu Veer',
    valley: 'Yamuna Valley',
    summary:
      'The god of justice of Naitwar, in the Yamuna Valley, and the story of the Brahmin who went up the ridge in a boy’s place.',
    intro:
      'Pokhu Veer is worshipped at the ancient Pokhu Devta Temple in Naitwar village, in Uttarkashi district, Uttarakhand, and is revered as the god of justice. Nobody is allowed to see the deity.',
    facts: [
      { label: 'Valley', value: 'Yamuna Valley' },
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
