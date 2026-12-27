# Station Names

A touch-friendly flashcard game with 398 Japanese railway stations across 22
lines. 
Guess from the first and last kana, ask for a train-line clue, or reveal the
answer.

The interface is available in English, Swedish, standard Japanese, and kana-only
Japanese. The game starts in Japanese on a first visit. Pick a language on the
opening screen or in the game header.

The opening screen cycles through illustrated trains from all 22 lines. Choose
**スタート** (**Start**) to play. The home button in the game header returns to
the opening screen.

## Play it

[Play it directly on GitHub Pages.](https://johanokl.github.io/station-names/)

## Settings

In **Settings**, choose the lines to play or open **Stations** to exclude
individual cards. Search by name or browse by line. The browser saves your
selected language, lines, station exclusions, and splash screen preference.

Check **Hide splash screen** to skip the opening screen on future visits. To
bring it back, turn on **Show splash screen** in **Settings → Display**.

## Implementation

Implemented with JavaScript and Vue.

Use Node.js 24 LTS to build locally.

```sh
npm ci
npm run dev
```

## Deploy on GitHub Pages

1. Push this project to a GitHub repository.
2. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as
   the source.

Every push to the default branch builds and publishes the game automatically. To
publish code you already pushed before enabling Pages, run **Deploy to GitHub
Pages** once from the **Actions** tab. The published URL is
`https://<owner>.github.io/<repository>/`.

For another static host, run `npm run build` and publish the contents of
`dist/`. The same build works at the domain root and in a subdirectory. Use `npm
run preview` to preview the build locally.

On Android, open the HTTPS site in Chrome and choose **Add to Home screen →
Install**. The game opens in a standalone window from its home screen icon and
works offline after the first online load. [Android web app
installation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)

## Station data

- Tokyu Toyoko, Den-en-toshi, Oimachi, Setagaya, Meguro, and Tamagawa lines.
  [Tokyu route map](https://www.tokyu.co.jp/railway/map/)
- [Minatomirai Line](https://www.mm21railway.co.jp/global/english/info/)
- JR East Yamanote Line and Nambu Line, including the Hama-Kawasaki branch.
  [Yamanote Line](https://media.jreast.co.jp/articles/1214),
  [Nambu Line](https://www.jreast.co.jp/press/2018/20181213.pdf#page=7),
  [Nambu branch](https://www.jreast.co.jp/press/2023/yokohama/20230724_y1.pdf#page=1)
- Tokyo Metro Hanzomon Line, Ginza Line, and Fukutoshin Line.
  [Tokyo Metro routes](https://www.tokyometro.jp/en/route_station/index.html)
- Toei Shinjuku Line and Toei Asakusa Line.
  [Toei subway stations](https://www.kotsu.metro.tokyo.jp/eng/subway_stations/)
- [Hanshin Main Line](https://hanshin.co.jp/station/)
- [JR West Osaka Loop, Kobe, and Yumesaki lines](https://www.jr-odekake.net/station/pdf/ubn.pdf)
- [Keikyu Main Line and Airport Line](https://www.keikyu.co.jp/ride/kakueki/)
- Seibu Ikebukuro Line from Ikebukuro to Agano and Seibu Shinjuku Line from
  Seibu-Shinjuku to Hon-Kawagoe. [Seibu Railway station guide](https://www.seiburailway.jp/railway/station/)

## License

Licensed under the [GNU General Public License v3.0](LICENSE).

## Authors

[Johan Lindqvist](https://github.com/johanokl) and AI.
