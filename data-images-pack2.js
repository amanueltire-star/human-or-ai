// Content Pack: "Old Masters" — real Rembrandt-attributed paintings held by
// museums worldwide, sourced from Category:Paintings_by_Rembrandt on
// Wikimedia Commons. All public domain (paintings centuries old). Gated
// behind a store purchase — only merged into ALL_IMAGES once unlocked.

const PACK2_REAL_PAINTING_FILES = [
  "Danae. Painting by Rembrandt. Hermitage. May 2021.jpg",
  "Govert Flinck (Sibilla, G. J.) (1615-1660) - Bathseba im Bade - 1337 - Führermuseum.jpg",
  "Harmensz van Rijn Rembrandt (Rembrandt-Schule) (1606-1669) - Bildnis der Hendrickje Stoffels - 2226 - Führermuseum.jpg",
  "Harmensz van Rijn Rembrandt (Schule) (17. Jhrdt.) - Bathseba (im Bade) - 2774 - Führermuseum.jpg",
  "Old Rabbi with cap.jpg",
  "Rembrandt (navolger van) - Hoofd van een meisje, Vrouwelijke studiekop, - 1931.0119 - Groninger Museum.jpg",
  "Rembrandt (navolger van) - Mannelijke tronie, Rabbi, - 1931.0120 - Groninger Museum.jpg",
  "Rembrandt (Rembrandt van Rijn) - A Woman in Bed - NG 827 - National Galleries of Scotland.jpg",
  "Rembrandt - Study of an Angel with the features of Titus - 300painti00gale 0185.jpg",
  "Rembrandt 20171205.jpg",
  "Rembrandt Artiest in zijn studio, 1629..jpg",
  "Rembrandt van Rijn (1606-1669) (after) - A Seated Man with a Stick - 90006943 - Brodsworth Hall.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Jan Lutma, or a member of the Molins family - 45734i - Wellcome Collection.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Jan Uytenbogaert, Preacher of the Remonstrants - 81031323 - Audley End House.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Jeremiah Mourning the Destruction of Jerusalem - 305 - Glasgow Museums Resource Centre.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Nicolaes Tulp (1593–1674) - 45814i - Wellcome Collection.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Old Scholar in a Vaulted Chamber - BIKGM-1715 - Williamson Art Gallery and Museum.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Portrait of a Man (The Standard Bearer, Floris Soop, 1604–1657) - 1970P265 - Birmingham Museums Trust.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Portrait of a Man - 90006922 - Brodsworth Hall.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Portrait of the Artist as a Young Man - A5.5 - Wigan Arts and Heritage Service.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Self Portrait - 754 - Glasgow Museums Resource Centre.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Self Portrait - CAI.163 - Victoria and Albert Museum.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Self Portrait - LDS103 - Burton Constable Hall.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Self Portrait - TWCMS , B8401 - Shipley Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Self-portrait - WA1845.60 - Ashmolean Museum.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - The Anatomy of Dr Nicolaes Tulp - 44578i - Wellcome Collection.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - The Good Samaritan* - 213 - Lamport Hall.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - The Holy Family in the Evening - 98 - Glasgow Museums Resource Centre.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - The Standard Bearer (Floris Soop, 1604–1657) - u.02.1997.167 - Ferens Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (after) - Tronie of a Man with a Feathered Beret - GUELI , GMAG 5905 - Guernsey Museum and Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - An Old Man in an Armchair - AH 1398-75 - Abbot Hall Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - Belshazzar's Feast - 1857-10 - Salford Museum and Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - Lady Holding a Fan - 1256 - Southampton City Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - Portrait of a Gentleman - 1257 - Southampton City Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - Portrait of a Young Girl - INVMG 1990.057.010 - Inverness Museum and Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - Portrait of an Elderly Man (copy of a painting from 1667) - TEMP.CH.0037 - Cannon Hall.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - The Anatomy Lesson of Dr Tulp - EU0464 - University of Edinburgh Art Collection.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - The Night Watch - WAGMG , RD.2301 - Warrington Museum and Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (copy after) - Windmill above a River - PA-242 - The Whitaker.jpg",
  "Rembrandt van Rijn (1606-1669) (copy of) - Portrait of a Boy - B.M.663 - Bowes Museum.jpg",
  "Rembrandt van Rijn (1606-1669) (copy of) - Portrait of an Old Man (Shylock) - 254 - Lamport Hall.jpg",
  "Rembrandt van Rijn (1606-1669) (follower of) - An Old Warrior - 41.7 - Barber Institute of Fine Arts.jpg",
  "Rembrandt van Rijn (1606-1669) (follower of) - Portrait of a Young Woman - P.1972.XX.337 - Courtauld Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (imitator of) - Portrait of a Man - LL 3158 - Lady Lever Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (imitator of) - Portrait of an Old Man - PLYMG.1937.81.436 - The Box.jpg",
  "Rembrandt van Rijn (1606-1669) (school of) - Christ and the Woman of Samaria - OP1 - Aberystwyth University, School of Art Museum and Galleries.jpg",
  "Rembrandt van Rijn (1606-1669) (school of) - The Angel Appearing to Hagar - WAG 957 - Walker Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) (studio of) - The Departure of the Shunammite Woman - CAI.78 - Victoria and Albert Museum.jpg",
  "Rembrandt van Rijn (1606-1669) - Diana and Actaeon - OP475 - Wolverhampton Art Gallery.jpg",
  "Rembrandt van Rijn (1606-1669) - Self Portrait - 35.600 - Burrell Collection.jpg",
  "Rembrandt van Rijn - Bust of a Young Bearded Man - RR-117 - Leiden Collection.jpg",
  "Rembrandt van Rijn - Man with a Golden Helmet - O 2246 - Slovak National Gallery.jpg",
  "Rembrandt van Rijn - Portrait of a Seated Woman with Her Hands Clasped - RR-113 - Leiden Collection.jpg",
  "Rembrandt van Rijn - The Weighing of Gold - O 1222 - Slovak National Gallery.jpg",
  "Rembrandt van Rijn - Three Musicians (Allegory of Hearing) - RR-105 - Leiden Collection.jpg",
  "Werkstatt, Rembrandt Harmensz van Rijn (1606-1669) - Esther - Kuckei7 - Gemäldegalerie.jpg",
  "Werkstatt, Rembrandt Harmensz van Rijn - Self-Portrait with a Velvet Beret and Iron Collar - 808 - Gemäldegalerie.jpg",
  "Workshop of Rembrandt Harmensz. van Rijn - Rembrandt Harmensz van Rijn (1606-1669) - 1977.6 - Fogg Museum.jpg",
  "Zugeschrieben, Rembrandt Harmensz van Rijn (1606-1669) - Old Man with Beard and Beret - 828A - Gemäldegalerie.jpg",
];

function buildPack2Entries() {
  let nextId = 2000;
  return PACK2_REAL_PAINTING_FILES.map((file) => {
    const name = file.replace(/\.(jpg|jpeg|png)$/i, "").replace(/_/g, " ").trim();
    return {
      id: nextId++,
      category: "Painting",
      answer: "human",
      imageUrl: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=500`,
      alt: `A painting attributed to the Rembrandt workshop or school: ${name}`,
      tell: "A real oil painting from the 1600s, held in a real museum collection — Rembrandt and his workshop, not a neural network.",
      hint: "This is centuries old — real oil paint on canvas or panel.",
    };
  });
}
