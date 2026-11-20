export type HymnEntry = { number: number; title: string };
export type HymnBook = { id: string; name: string; hymns: HymnEntry[] };

/**
 * Starter selection from "Hymns" (1985 edition). It is NOT the full book.
 * Add more entries (or more books, e.g. the Children's Songbook) to this file;
 * the form pickers, /hymns page and search all read from `hymnBooks`.
 * Official index: https://www.churchofjesuschrist.org/media/music
 */
const hymns: HymnEntry[] = [
  { number: 1, title: 'The Morning Breaks' },
  { number: 2, title: 'The Spirit of God' },
  { number: 3, title: 'Now Let Us Rejoice' },
  { number: 5, title: 'High on the Mountain Top' },
  { number: 7, title: 'Israel, Israel, God Is Calling' },
  { number: 19, title: 'We Thank Thee, O God, for a Prophet' },
  { number: 26, title: "Joseph Smith's First Prayer" },
  { number: 27, title: 'Praise to the Man' },
  { number: 29, title: 'A Poor Wayfaring Man of Grief' },
  { number: 30, title: 'Come, Come, Ye Saints' },
  { number: 70, title: 'Come, Thou Fount of Every Blessing' },
  { number: 72, title: 'Praise to the Lord, the Almighty' },
  { number: 81, title: 'Press Forward, Saints' },
  { number: 84, title: 'Faith of Our Fathers' },
  { number: 85, title: 'How Firm a Foundation' },
  { number: 86, title: 'How Great Thou Art' },
  { number: 105, title: 'Master, the Tempest Is Raging' },
  { number: 112, title: 'Savior, Redeemer of My Soul' },
  { number: 113, title: "Our Savior's Love" },
  { number: 116, title: 'Come, Follow Me' },
  { number: 124, title: 'Be Still, My Soul' },
  { number: 129, title: 'Where Can I Turn for Peace?' },
  { number: 130, title: 'Be Thou Humble' },
  { number: 134, title: 'I Believe in Christ' },
  { number: 136, title: 'I Know That My Redeemer Lives' },
  { number: 152, title: 'God Be with You Till We Meet Again' },
  { number: 165, title: "Abide with Me; 'Tis Eventide" },
  { number: 166, title: 'Abide with Me!' },
  { number: 169, title: 'As Now We Take the Sacrament' },
  { number: 170, title: 'God, Our Father, Hear Us Pray' },
  { number: 171, title: 'With Humble Heart' },
  { number: 172, title: 'In Humility, Our Savior' },
  { number: 174, title: 'While of These Emblems We Partake' },
  { number: 175, title: 'O God, the Eternal Father' },
  { number: 183, title: 'Reverently and Meekly Now' },
  { number: 184, title: 'Again Our Dear Redeeming Lord' },
  { number: 190, title: 'There Is a Green Hill Far Away' },
  { number: 193, title: 'I Stand All Amazed' },
  { number: 194, title: 'Oh, It Is Wonderful' },
  { number: 199, title: 'He Is Risen!' },
  { number: 200, title: 'Christ the Lord Is Risen Today' },
  { number: 201, title: 'Joy to the World' },
  { number: 202, title: 'O Come, All Ye Faithful' },
  { number: 204, title: 'Silent Night' },
  { number: 206, title: 'Away in a Manger' },
  { number: 209, title: 'Hark! The Herald Angels Sing' },
  { number: 213, title: 'The First Noel' },
  { number: 219, title: 'Because I Have Been Given Much' },
  { number: 220, title: 'Lord, I Would Follow Thee' },
  { number: 237, title: 'Do What Is Right' },
  { number: 239, title: 'Choose the Right' },
  { number: 240, title: 'Know This, That Every Soul Is Free' },
  { number: 241, title: 'Count Your Blessings' },
  { number: 243, title: 'Let Us All Press On' },
  { number: 246, title: 'Onward, Christian Soldiers' },
  { number: 249, title: 'Called to Serve' },
  { number: 250, title: 'We Are All Enlisted' },
  { number: 256, title: 'Shall the Youth of Zion Falter?' },
  { number: 259, title: 'Hope of Israel' },
  { number: 264, title: 'Hark, All Ye Nations!' },
  { number: 284, title: 'If You Could Hie to Kolob' },
  { number: 292, title: 'O My Father' },
  { number: 294, title: 'Love at Home' },
  { number: 300, title: 'Families Can Be Together Forever' },
  { number: 301, title: 'I Am a Child of God' },
  { number: 302, title: 'I Know My Father Lives' },
  { number: 304, title: 'Teach Me to Walk in the Light' },
  { number: 308, title: 'Love One Another' },
];

export const hymnBooks: HymnBook[] = [{ id: 'hymns', name: 'Hymns (1985)', hymns }];

export const allHymns: HymnEntry[] = hymnBooks.flatMap((b) => b.hymns).sort((a, b) => a.number - b.number);

export function findHymnByNumber(n: number) {
  return allHymns.find((h) => h.number === n);
}
export function findHymnByTitle(title: string) {
  const t = title.trim().toLowerCase();
  return allHymns.find((h) => h.title.toLowerCase() === t);
}
