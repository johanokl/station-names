# Station Names · 駅名

[**Play Station Names in your browser**](https://johanokl.github.io/station-names/)

Can you guess a Japanese railway station from the first and last characters of
its name? Challenge yourself with  **917 stations across 65 train lines** in the
Tokyo and Kansai regions.

## How to play

1. Choose **スタート** (**Start**) on the opening screen.
2. Look at the first and last kana. Each blank stands for one missing character.
   When several stations share the same clue, an ellipsis takes the place of the
   blanks and the card shows the possible lengths.
3. Make a guess. For a hint, choose **Show train lines**. The list can include
   nearby transfers and lines outside your selection. On smaller screens, long
   lists use railway badges to fit all the lines on screen.
4. Choose **Show answer** or **Show answers** to reveal the kana tiles, station
   names, and rōmaji readings. All matches appear together, with numbers linking
   each answer to its line hints. Use **Next** to continue or **Previous** to
   revisit a card.

You can play entirely in your head. The game shuffles the deck and shows each
card once before reshuffling. Changing the selected lines, stations, or grouping
mode starts a new deck.

## Language and settings

The game opens in Japanese on your first visit. Use the language menu on the
opening screen or in the game header to choose **English**, **Svenska**, or
**日本語**. For Japanese without kanji in the instructions and station names,
choose **かな**. You can switch languages without losing your place.

- **Settings → Train lines** lets you choose which lines to practice. To learn
  one route at a time, choose **Clear all** and then select a line.
- **Settings → Stations** lets you exclude individual stations. Search by
  Japanese name, kana, or rōmaji, or filter by line. An exclusion applies to
  every line that serves that station.
- **Settings → Display → Group matching stations** is enabled by default.
  Turn it off to practice one station per card.
- **Hide splash screen** skips the opening animation on future visits. To
  restore it, turn on **Show splash screen** under **Settings → Display**.
  The home button takes you back to the illustrated trains at any time.

Your browser saves these preferences locally. Reloading the page starts a
fresh deck.

## Offline play

Open the game online and let it finish loading. Once your browser has cached
the game, you can play offline. On Android, you can also use Chrome’s
**Add to Home screen → Install** option to launch it in a standalone window.
[Learn more about installing web apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable).

## Train lines and station data

The table lists playable stations per line. A station on several selected lines
appears just once in the deck. Names shorter than three kana are excluded so
every answer has at least one hidden character.

| Railway and source | Lines and playable card counts |
| --- | --- |
| [Tokyu](https://www.tokyu.co.jp/railway/map/) | Tōyoko Line (21), Den-en-toshi Line (25), Ōimachi Line (18), Setagaya Line (10), Meguro Line (13), Tōkyū Tamagawa Line (7), Ikegami Line (15), Tōkyū Shin-Yokohama Line (3), Kodomonokuni Line (3) |
| [Yokohama Minatomirai Railway](https://www.mm21railway.co.jp/global/english/info/) | Minatomirai Line (6) |
| [JR East](https://www.jreast.co.jp/E/info/map_a4ol.pdf) | Yamanote Line (30), JR Nambu Line (28), Keihin–Tōhoku–Negishi Line (46), Chūō Rapid Line (23), Chūō–Sōbu Local Line (38), Saikyō Line (18), Shōnan–Shinjuku Line (16), Ueno–Tokyo Line (4), Tōkaidō Line (21), Yokosuka Line (18), Sōbu Rapid Line (9), Jōban Rapid Line (10), Jōban Local Line (15), Keiyō Line (18), Musashino Line (26), Yokohama Line (19), Tsurumi Line (13), Utsunomiya Line (28), Takasaki Line (23) |
| [Tokyo Metro](https://www.tokyometro.jp/en/route_station/index.html) | Hanzōmon Line (14), Ginza Line (19), Fukutoshin Line (16), Marunouchi Line (28), Hibiya Line (22), Tōzai Line (22), Chiyoda Line (19), Yūrakuchō Line (24), Namboku Line (18) |
| [Toei Subway](https://www.kotsu.metro.tokyo.jp/eng/subway_stations/) | Toei Shinjuku Line (21), Toei Asakusa Line (19), Toei Mita Line (26), Toei Ōedo Line (38) |
| [Odakyū](https://www.odakyu.jp/station/) | Odakyū Odawara Line (46), Odakyū Enoshima Line (17), Odakyū Tama Line (8) |
| [Keiō](https://www.keio.co.jp/assets/pdf/train/station/rosenzu.pdf) | Keiō Line (31), Keiō New Line (4), Keiō Sagamihara Line (12), Keiō Takao Line (7), Keiō Keibajō Line (2), Keiō Dōbutsuen Line (2), Keiō Inokashira Line (17) |
| [Tokyo Waterfront Area Rapid Transit](https://www.twr.co.jp/en/tabid/237/Default.aspx) | Rinkai Line (8) |
| [Enoshima Electric Railway](https://www.enoden.co.jp/train/station/) | Enoden (14) |
| [Tokyo Monorail](https://www.tokyo-monorail.co.jp/english/guidance/) | Tokyo Monorail (11) |
| [Yurikamome](https://www.yurikamome.co.jp/en/) | Yurikamome (16) |
| [Saitama New Urban Transit](https://www.new-shuttle.jp/station/) | New Shuttle (Ina Line) (12) |
| [Keikyu](https://www.keikyu.co.jp/ride/kakueki/) | Keikyū Main Line (48), Keikyū Airport Line (7) |
| [Seibu Railway](https://www.seiburailway.jp/railway/station/) | Seibu Ikebukuro Line (29), Seibu Shinjuku Line (29) |
| [Hanshin Electric Railway](https://hanshin.co.jp/station/) | Hanshin Main Line (32) |
| [JR West](https://www.jr-odekake.net/station/pdf/ubn.pdf) | Ōsaka Loop Line (18), JR Kōbe Line (35), JR Yumesaki Line (4) |

## Run locally

The game uses JavaScript, Vue, and Vite. With Node.js 24 and npm installed,
run these commands from the project directory and open the local URL printed
by Vite.

```sh
npm ci
npm run dev
```

To test the production build, including offline support, run the following
commands and open the preview URL.

```sh
npm run build
npm run preview
```

### Where to make changes

- [Station data](src/stations.js) contains the line names, station readings,
  and connections. A route ID prefixed with `~` marks a nearby transfer used
  only as a clue.
- [Interface text](src/strings.js) contains the translations for all three
  languages and the Japanese kana option.
- [The train renderer](src/splash-trains.js) defines the train models and
  draws the cars. [The opening screen](src/SplashScreen.vue) animates them.

## Deployment

To publish a fork on GitHub Pages, choose **GitHub Actions** as the source
under **Settings → Pages → Build and deployment**. The
[deployment workflow](.github/workflows/deploy.yml) builds and publishes the
game on each push to the default branch. To publish the current version
immediately, run **Deploy to GitHub Pages** from the **Actions** tab.

For another static host, run `npm run build` and publish the contents of
`dist/`. The build works at the domain root or in a subdirectory.

## License

Licensed under the [GNU General Public License v3.0](LICENSE).

## Authors

[Johan Lindqvist](https://github.com/johanokl) and AI.
