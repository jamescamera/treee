// The whole family lives in this file. To add someone, add an entry to `people`
// and point a child's `father` or `mother` at the new id. The page draws itself.
// level: "strong" | "probable" | "possible" | "find" (not found yet)
window.FAMILY = {
  updated: "25 December 2026",
  couple: ["edward-sweeney", "catherine-brennan"],
  children: ["margaret-sweeney", "edward-sweeney-jr", "john-sweeney"],

  sources: {
    family: { t: "Family information", note: "Names, birth years and the marriage year this search started from." },
    marriage: { t: "Achonry marriage register, transcribed", u: "http://www.uvawahoo.net/genealogy/Ireland/1279231Item2.htm", note: "Read directly. Some names are marked uncertain by the transcriber." },
    baptism: { t: "Achonry baptism register, transcribed", u: "http://uvawahoo.net/Genealogy/Ireland/1279230Item16.htm", note: "Read directly. A partial transcription of a hard-to-read film." },
    census: { t: "1901 and 1911 census, National Archives of Ireland", u: "https://nationalarchives.ie/collections/search-the-census/", note: "Read directly. Ages in these returns are often several years out." },
    c26: { t: "1926 census, National Archives of Ireland", u: "https://nationalarchives.ie/collections/search-the-1926-census/", note: "Read directly." },
    griffith: { t: "Griffith's Valuation, Achonry parish", u: "https://www.failteromhat.com/griffiths/sligo/achonry.htm", note: "Read directly. Lists who held land in the 1850s, but not how they were related." },
    forms: { t: "1841 and 1851 census search forms", u: "http://censussearchforms.nationalarchives.ie/", note: "Seen only in search summaries. The site was down, so the entry still needs opening." },
    myheritage: { t: "MyHeritage family tree", u: "https://www.myheritage.com/names/edward_sweeney", note: "Seen only in search summaries. Added by another researcher." },
    forum: { t: "Sweeneys from Co. Sligo, Genealogy.com post", u: "https://www.genealogy.com/forum/surnames/topics/sweeney/266/", note: "Seen only in search summaries. One descendant's account, with no records attached." },
    ancestry: { t: "Ancestry listing for Luke Sweeney", u: "https://www.ancestry.com/genealogy/records/results?firstName=luke&lastName=sweeney", note: "Seen only in search summaries." }
  },

  people: {
    "edward-sweeney": {
      first: "Edward", last: "Sweeney", years: "1882–1963", level: "strong",
      father: "patrick-sweeney", mother: "margaret-queenan",
      place: "Achonry, Co. Sligo",
      story: "Edward married Catherine Brennan in Achonry parish on 8 February 1909. His witness was a Patrick whose surname the transcriber read as “Quenan?”, which may point to his mother's family. He was away from home on both the 1911 and 1926 census nights.",
      facts: [["Born", "1882, Ireland"], ["Married", "8 February 1909"], ["Died", "1963, from an online tree"]],
      kin: ["Probable brothers and sister", "Patrick (about 1879), Luke (about 1885), Margaret Jane (about 1891)"],
      doubt: "No record found yet names his parents. The case for Patrick and Margaret rests on the farm where his wife was living in 1926.",
      src: ["family", "marriage", "c26", "myheritage"]
    },
    "catherine-brennan": {
      first: "Catherine", last: "Brennan", years: "born about 1875", level: "strong",
      father: "matthew-brennan", mother: "catherine-marren",
      place: "Carrowntober, then Achonry",
      story: "In 1911 Catherine was at her parents' home in Carrowntober with her baby, Margaret. By 1926 she was running the house in Achonry as Katie Sweeney, married 17 years, with three children at home.",
      facts: [["Born", "about 1875, Co. Sligo"], ["Married", "8 February 1909"], ["Children", "5 born, 3 living in 1926"]],
      kin: ["Brothers and sisters", "Bridget (baptised 1877), Martin (about 1880), Nora (about 1883), John (about 1887), Matthew (about 1889), Thomas (about 1894)"],
      doubt: "",
      src: ["marriage", "census", "c26"]
    },
    "margaret-sweeney": {
      first: "Margaret", last: "Sweeney", years: "born about 1910", level: "strong", place: "Achonry",
      story: "Known as Peggy in an online tree. She was a baby at her Brennan grandparents' home in 1911, and a 15-year-old at school in 1926.",
      facts: [["Born", "1910 or 1911, Co. Sligo"]], src: ["census", "c26", "myheritage"]
    },
    "edward-sweeney-jr": {
      first: "Edward", last: "Sweeney", years: "born about 1915", level: "strong", place: "Achonry",
      story: "Aged 11 at home in Achonry in 1926, with his mother, Margaret and John.",
      facts: [["Born", "about 1915"]], src: ["c26"]
    },
    "john-sweeney": {
      first: "John", last: "Sweeney", years: "born about 1917", level: "strong", place: "Achonry",
      story: "The youngest at home in 1926, aged 9.",
      facts: [["Born", "about 1917, Co. Sligo"]], src: ["c26", "myheritage"]
    },
    "patrick-sweeney": {
      first: "Patrick", last: "Sweeney", years: "born about 1841", level: "probable",
      father: "james-sweeney", mother: "kathleen-gilligan", place: "Achonry, Co. Sligo",
      story: "A farmer in Achonry in 1901, with his wife Margaret and children Patrick, Luke and Margaret Jane. By 1911 Luke held a farm there beside James and Bridget Devaney. In 1926 Edward's wife was living next door to the same couple.",
      facts: [["Born", "about 1841, Co. Sligo"], ["Work", "Farmer"]],
      doubt: "Edward isn't listed with him in 1901. Edward's birth or marriage record would settle it.",
      src: ["census", "c26", "forum"]
    },
    "margaret-queenan": {
      first: "Margaret", last: "Queenan", years: "born about 1851", level: "probable",
      father: "queenan-father", mother: "queenan-mother", place: "Achonry, Co. Sligo",
      story: "Her maiden name appears as Queenan in one account and Cunnane in another. Both are forms of the same Irish surname. The witness at Edward's wedding, Patrick “Quenan?”, may have been her relative.",
      facts: [["Born", "about 1851, Co. Sligo"], ["Also spelled", "Cunnane"]],
      doubt: "One account gives her nine children, but another tree makes Edward one of twelve.",
      src: ["census", "forum", "ancestry", "marriage"]
    },
    "matthew-brennan": {
      first: "Matthew", last: "Brennan", years: "born about 1842", level: "strong",
      father: "brennan-father", mother: "brennan-mother", place: "Carrowntober, Tubbercurry",
      story: "A farmer at Carrowntober. In 1911 he and Catherine had been married 38 years and had had 11 children, 8 of them still living.",
      facts: [["Born", "about 1842, Co. Sligo"], ["Married", "about 1873"], ["Work", "Farmer"]],
      doubt: "", src: ["census", "baptism"]
    },
    "catherine-marren": {
      first: "Catherine", last: "Marren", years: "born 1844–1849", level: "strong",
      father: "martin-marren", mother: "anne-higgins", place: "Carrowntober, Tubbercurry",
      story: "In 1917, as Mrs Catherine Brennan of “Carrantubber, Tubbercurry”, she asked for a search of the 1851 census. That request preserved the names of both her parents.",
      facts: [["Born", "between 1844 and 1849"], ["Married", "about 1873"]],
      doubt: "The 1877 baptism spells her surname “Mare”, which looks like a misreading of Marren.",
      src: ["baptism", "forms", "census"]
    },
    "james-sweeney": {
      first: "James", last: "Sweeney", years: "wed about 1820", level: "possible", place: "Achonry or Chaffpool",
      story: "A descendant's account names him as Patrick's father, with a brother called Owen. Griffith's Valuation lists both a James and an Owen Sweeny in Achonry in the 1850s.",
      facts: [["Married", "about 1820"]],
      kin: ["Children named in that account", "James, John, Patrick, Edward (1822–1900, went to Australia), Winifred, Kathleen, Mary"],
      doubt: "This rests on one online post, and on Patrick being Edward's father.",
      src: ["forum", "griffith"]
    },
    "kathleen-gilligan": {
      first: "Kathleen", last: "Gilligan", years: "wed about 1820", level: "possible", place: "Achonry or Chaffpool",
      story: "Named as James's wife in the same account. A James Gilligan held land at nearby Chaffpool in the 1850s.",
      facts: [["Married", "about 1820"]], doubt: "This rests on one online post.",
      src: ["forum", "griffith"]
    },
    "martin-marren": {
      first: "Martin", last: "Marren", years: "living 1851", level: "strong", place: "Carrowntober, Tubbercurry",
      story: "Named as Catherine's father in her 1917 request. Griffith's Valuation lists a Martin “Marron” holding land at Carrowntober in the 1850s.",
      facts: [["Home", "Carrowntober"]], doubt: "The 1917 entry was seen in search summaries and still needs opening.",
      src: ["forms", "griffith"]
    },
    "anne-higgins": {
      first: "Anne", last: "Higgins", years: "living 1851", level: "strong", place: "Carrowntober, Tubbercurry",
      story: "Named as Catherine's mother, with her maiden name, in the 1917 request.",
      facts: [["Home", "Carrowntober"]], doubt: "The 1917 entry was seen in search summaries and still needs opening.",
      src: ["forms"]
    },
    "queenan-father": { first: "Margaret's", last: "father", years: "", level: "find", story: "Not found yet. Patrick and Margaret's marriage record, probably from the 1870s, should name him.", src: [] },
    "queenan-mother": { first: "Margaret's", last: "mother", years: "", level: "find", story: "Not found yet. Civil marriage records name fathers only, so she'll need a baptism or a census search form.", src: [] },
    "brennan-father": { first: "Matthew's", last: "father", years: "", level: "find", story: "Not found yet. Luke, Martin, Patrick and Thomas Brennan all held land at Carrowntober in the 1850s, and any of them could be him.", src: ["griffith"] },
    "brennan-mother": { first: "Matthew's", last: "mother", years: "", level: "find", story: "Not found yet. Matthew's own request for a census search, if he made one, would name her.", src: [] }
  },

  events: [
    ["About 1820", "James Sweeney and Kathleen Gilligan marry, by one descendant's account.", "james-sweeney"],
    ["1851", "Martin Marren and Anne Higgins are at Carrowntober with their daughter Catherine.", "martin-marren"],
    ["About 1873", "Matthew Brennan marries Catherine Marren.", "matthew-brennan"],
    ["About 1875", "Catherine Brennan is born.", "catherine-brennan"],
    ["1882", "Edward Sweeney is born.", "edward-sweeney"],
    ["1909", "Edward and Catherine marry on 8 February, with Nora Brennan as a witness.", "edward-sweeney"],
    ["1911", "Catherine and baby Margaret are staying with the Brennans.", "margaret-sweeney"],
    ["1917", "Catherine Marren, now Mrs Brennan, asks for proof from the 1851 census.", "catherine-marren"],
    ["1926", "Catherine is head of the house in Achonry, with Margaret, Edward and John.", "catherine-brennan"],
    ["1963", "Edward dies, according to an online tree.", "edward-sweeney"]
  ],

  next: [
    ["Edward and Catherine's marriage", "8 February 1909", "Should name both fathers. This confirms or rules out Patrick Sweeney."],
    ["Matthew Brennan and Catherine Marren's marriage", "About 1873", "Should name Matthew's father, and check that hers was Martin."],
    ["Patrick Sweeney and Margaret Queenan's marriage", "Probably 1870s", "Should name both fathers, and settle Queenan or Cunnane."]
  ]
};
