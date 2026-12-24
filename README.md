# Books

Books of the Western esoteric tradition. Most texts are in the public domain;
permission-published texts state their rights separately.

| Work | Edition | Which |
| --- | --- | --- |
| `fama-fraternitatis` | `1887-vaughan-waite` | Vaughan's translation (1652) as A. E. Waite printed it, *The Real History of the Rosicrucians*, 1887 |
| `confessio-fraternitatis` | `1887-vaughan-waite` | Vaughan's translation, revised by Waite against the Latin, 1887 |
| `true-and-invisible-rosicrucian-order` | `1927` | Paul Foster Case's first edition |
| `true-and-invisible-rosicrucian-order` | `1933` | Third edition, revised and enlarged, by permission of B.O.T.A. See `RIGHTS.md` for the gap in the source numbering |
| `law-of-chemical-equilibrium` | `collected` | Eleven articles by Paul F. Case, from *New Thought* (1909–1910) and *Advanced Thought* (1922), with a note on the numbering |
| `secret-doctrine-of-the-tarot` | `1916-word` | Paul Foster Case's first writing on the Tarot, the twelve chapters printed in *The Word*, March 1916 to September 1917, with its figures |
| `introduction-to-the-study-of-the-tarot` | `1918-azoth` | Case's first complete account of the Tarot, the twelve chapters as first printed in *Azoth*, October 1918 to September 1919 (the 1920 book's text before its preface was added) |
| `life-power` | `typescript` | Case's notes of his Hotel Astor talks of December 1922, in four parts, from a later typed copy (the first typing is not held) |
| `kybalion` | `1908` | The Yogi Publication Society, 1908, the first printing |
| `cloud-upon-the-sanctuary` | `1909-de-steiger` | Isabel de Steiger's translation, third issue, Rider, 1909, with Waite's introduction |
| `sepher-yetzirah` | `1923-stenring` | Knut Stenring's translation, Rider, 1923, with Waite's introduction (Stenring's Notes still to come) |
| `chaldean-oracles` | `1895-westcott` | W. Wynn Westcott's, Collectanea Hermetica VI, 1895 |
| `school-of-ageless-wisdom` | `typescript` | Paul Foster Case's lessons for the School, 95 in seven parts, from the School's own typed lessons (undated) |
| `oracle-of-tarot` | `typescript` | Case's course in divination by the Tarot, ten lessons, from the School's typed lessons (undated) |
| `correlation-of-sound-and-colour` | `typescript` | Case's text on the tones and the colours, with its four diagrams, from the School's typescript (undated) |
| `master-r-communications` | `2020-clark` | *Master R: Communications*: the 49 communications of 1947–48 in Appendix II of Paul A. Clark's *Paul Foster Case: His Life and Works*, reproduced by permission |
| `master-r-thirty-two-paths` | `2020-clark` | *Master R: Thirty-Two Paths of Wisdom*: the 1919 communication in Appendix I of Clark's book, reproduced by permission |
| `gematria-notebooks` | `2009-compilation` | *The Gematria Notebooks of Paul Foster Case*: his notebooks as Ron Ferrare copied and enlarged them, from a typed compilation of 2009, published by permission (its `RIGHTS.md`) |

The `publicDomain` field in an edition's `book.json` applies only to editions
that are public domain. A permission-published edition uses `rights` instead;
its rights statement governs that text, which is outside the scope of this
repository's CC0 dedication. See the edition's `RIGHTS.md` for source and scope.

## Publishing PDFs

Commit and push a text change to `main`. The `PDFs` workflow builds every
edition, refreshes the rolling GitHub release, and uploads the PDFs named in
`publication.json` to the public Cloudflare R2 bucket at
`pdf.rosicrucian.dev`. No local `npm run` command is needed for publishing.
Use `npm run pdf` if you want to inspect the PDFs before pushing.

A book or volume has one stable `name` in the catalog. Readers get the
screen layout at `<name>.pdf`. The Letter version remains available at
`<name>-print.pdf`, and older `<name>-screen.pdf` links serve the same bytes
as the default. Both layouts are listed in the catalog's `pdfs` object.
Existing plain links that used to open the Letter version now open the
screen layout. Tagged releases keep their original files.

To list a book on the website, add its `name` to `publication.json` and its metadata to the
website's `src/lib/books.ts`. PDFs not listed in `publication.json` are not
uploaded to the public R2 bucket.


## Formatting

Markdown (CommonMark with GFM footnotes), with a few tags for what
Markdown cannot say. A renderer needs only these:

| Mark | Meaning |
| --- | --- |
| `## `, `### ` | The print's headings, as printed (closing full stops kept) |
| `> ` | A passage the print sets in from both margins: a quotation |
| `> ` with `<br />` after each line | Quoted verse, a line each (set one block per line) |
| `[^1]` … `[^1]:` | The print's footnotes |
| `*…*` | Italics as printed |
| `<Center>…</Center>` | A line the print sets centred (a dedication, "Finis") |
| `<Right>…</Right>` | A line the print sets to the right (an oracle's authority) |
| `<Rule />` | A short rule set centred, not a full-width break |
| `<EditorNote>…</EditorNote>` | A paragraph in the editors' voice, not the book's |
| `<EditorGap>…</EditorGap>` | The same within a line: a sign or figure the copy lacks, marked where it stood |
| `![…](images/<name>.png)` | A figure, from the edition's `images/`, by a path relative to the file |
| `[…](03.mdx)`, `[…](../section-a/09.mdx#p12)`, `[…](../section-b/)` | A link within the text, to one of its contents or to a part, relative to the edition |
| `<Cite>…</Cite>` | The source of the quotation before it, set under it |
| `<KeepTogether>…</KeepTogether>` | Kept on one page in print (a short list, a table with its heading) |
| `<TarotGroups />`, `<TarotGroups unit="Class" />` | The tableau of the 112 nine-Key combinations (the Tarot Instruction), drawn from `print/tarot-groups.ts`; `unit` is the printing's own noun for one of the eight, the School's Group by default and B.O.T.A.'s Class where it prints that |

Dashes: a text keeps the print's dashes as `—`; the school's renderer also
turns `--` into one, and straight quotes into curly ones (smartypants),
so a text may use either. Plain inline HTML passes (`<br />`, `<sup>`).
Nothing else is interpreted: no JSX, no imports, no front matter.

A figure's alt text may end in `|WxH`, its size as shown in the print.
A consumer serves each edition's `images/` wherever it likes and rewrites
the relative path (botaschool serves them at
`/images/books/<work>/<edition>/`); it shows each of a text's contents
wherever it likes and rewrites a link to one the same way (`links` in
`mdx.mjs`; the repository's own print makes them links within the PDF).
