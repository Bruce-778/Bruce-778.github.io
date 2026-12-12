# Image sources

The page uses the owner's portrait, actual product screenshots, campus photographs, and official conference covers. Publication previews show the conference artwork.

## Homepage landscape

The owner lists Hangzhou and Ningbo as home locations. The introductory section uses a West Lake illustration created for this site with OpenAI Image Gen on 2026-12-12. The original panorama was encoded at its native 2021 × 778 resolution as `public/assets/west-lake.webp`. CSS positions this decorative background independently from the owner's original portrait.

## Conference covers — updated 2026-10-18

| Local asset | Official source | Displayed material |
| --- | --- | --- |
| `public/assets/conferences/icic-2026.webp` | [Springer proceedings, Part VII](https://link.springer.com/book/10.1007/978-981-92-3557-5) · [Publisher's full-resolution cover](https://media.springernature.com/full/springer-static/cover-hires/book/978-981-92-3557-5) | Official cover of *Advanced Intelligent Computing Technology and Applications*, ICIC 2026, Part VII, CCIS volume 3040. This is the volume containing Binghao Tu's [CogniLoad paper](https://link.springer.com/chapter/10.1007/978-981-92-3557-5_2). Converted to WebP with the complete design retained. © Springer Nature. |
| `public/assets/conferences/gccce-2025.webp` | [GCCCE 2025 Teacher Forum proceedings](https://gccce2025.jiangnan.edu.cn/dfiles/18334/doc/pdf/jiaoshi.pdf#page=1) | Complete first-page conference proceedings cover, rendered directly from the official PDF. Source: GCCCE 2025 / Jiangnan University. |
| `public/assets/conferences/emnlp-2025-official-hero.webp` | [EMNLP 2025 official homepage](https://2025.emnlp.org/) · [Official background photograph](https://2025.emnlp.org/assets/images/suzhou_city/emnlp_2025_background.jpg) · [30th anniversary logo](https://2025.emnlp.org/assets/images/logos/30thLogo.svg) | The official homepage's promotional hero, captured at its native narrow-screen layout: 30th anniversary mark, conference title, dates, and Suzhou skyline. Rendered from a locally archived copy of the official HTML, CSS, and original assets because the remote browser connection timed out; the hero's design and text were not modified. Only the navigation and content outside the hero are excluded. Captured as 420 × 570 and converted losslessly to WebP. The original “Photo by 4045 from Getty Images” credit remains visible. Conference design: EMNLP / ACL; photograph: 4045 / Getty Images, as credited by the official site. |
| `public/assets/conferences/citers-2025.webp` | [CITERS 2025](https://citers2025.cite.hku.hk/) · [Official conference poster](https://citers2025.cite.hku.hk/wp-content/uploads/citers2025_poster.jpg) | Complete official symposium poster, “Touching Hearts and Inspiring Minds with Emerging Digital Technologies.” Converted to WebP without changing its design. Source: Centre for Information Technology in Education, The University of Hong Kong. |

Each cover is presented beside its corresponding publication. Desktop cards use two columns and equal-height artwork, retaining each image's original aspect ratio without padded landscape frames. On phones, covers sit beside their titles in a single list. Selecting a cover opens a larger preview with links to the official source and the author's paper. The images identify the conferences; they are not represented as photographs of the owner's attendance or as original artwork. Rights remain with their respective owners.

## Existing assets retained

- `profile.jpg`: portrait supplied by the site owner.
- `xioohtravel.png`, `xioohplanner.png`: screenshots of the owner's live products at [Xiooh Travel](https://xioohtravel.com/) and [XioohPlanner](https://xioohplanner.vercel.app/).
- `cityu-campus.jpg`, `zjut-campus.jpg`: existing campus photographs retained from the previous site. These are campus illustrations, not photographs claiming the owner's participation in an event.
- `cityu-campus.webp` is a 1280 × 850 web copy of `cityu-campus.jpg`. The gallery and education section share this smaller version. The original JPEG remains available.
- `bruce-tu-resume.pdf`: the exact résumé supplied by the owner on 2026-10-15, published at their request.

The older `public/assets/papers/` figure files are retained in the repository for history but are not referenced by the page or carousel.

## UI icons

All regular-weight SVGs in `src/icons/` come from [Phosphor Icons](https://github.com/phosphor-icons/core/tree/2b75f3ad12b420c9504ef05df8d2564a28f8500e/assets/regular). The artwork is unchanged. The MIT license is retained in `src/icons/LICENSE`.

- Navigation, contact and project links use translate, github-logo, envelope-simple, file-text, download-simple, map-pin and squares-four.
- Honors and the GCCCE 2025 nomination use medal.
- The cover viewer uses magnifying-glass-plus, caret-left, caret-right and x.

## Local fonts

The website serves WOFF2 files from `public/assets/fonts/`. These were downloaded through the [Google Fonts CSS API](https://developers.google.com/fonts/docs/css2). Each family has a copy of its SIL Open Font License in that directory.

| Typeface | Use | Source and license |
| --- | --- | --- |
| DM Sans | Latin body text, numbers and controls | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/dmsans) · [OFL](public/assets/fonts/dmsans-OFL.txt) |
| EB Garamond | Name, English headings and italic motto (subset) | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/ebgaramond) · [OFL](public/assets/fonts/ebgaramond-OFL.txt) |
| Noto Sans SC | Chinese body text and controls, subset for page copy | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/notosanssc) · [OFL](public/assets/fonts/notosanssc-OFL.txt) |
| Noto Serif SC | Subset for the Chinese name and headings | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/notoserifsc) · [OFL](public/assets/fonts/notoserifsc-OFL.txt) |
| Whisper | Bruce signature in the header and English introduction | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/whisper) · [OFL](public/assets/fonts/whisper-OFL.txt) |

## University marks

- Peking University. The red seal comes from the [official circular emblem package](https://vim.pku.edu.cn/docs/20240527144201516364.zip) on the [visual identity site](https://vim.pku.edu.cn/xzzq/).
- East China Normal University. The red circular seal is cropped from the university’s [official mark reference](https://www.ecnu.edu.cn/info/1086/53318.htm). Both seals retain their original colors.
- City University of Hong Kong. The standalone symbol uses the original paths and gradient from the [official bilingual logo](https://template.cityu.edu.hk/template/logo/CityU/CityU_Horizontal_Logo_CMYK.svg), as displayed by the [Department of Computer Science](https://www.cs.cityu.edu.hk/).
- Zhejiang University of Technology. The blue seal is taken from the cover of the university’s [2020–2021 undergraduate teaching quality report](https://info.zjut.edu.cn/UploadFile/2021/11/15/202111153541512.pdf).
