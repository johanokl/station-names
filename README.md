# Station Names

A touch-friendly flashcard game with 245 Japanese railway stations across 12
lines and an English, Swedish, or Japanese interface.

Guess from the first and last kana, ask for a train-line clue, or reveal the
answer.

Choose **Start** on the opening screen to play.

## Play it

[Play it directly on GitHub Pages](https://johanokl.github.io/station-names/)

## Settings

In **Settings**, choose the lines to play or open **Stations** to exclude
individual cards. Search by name or browse by line. The browser saves your
selected language, lines, and station exclusions.

The splash screen can be skipped on future visits by pressing
**Hide splash screen** and brought back in **Settings → Display**.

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

- [Tokyu](https://www.tokyu.co.jp/railway/map/)
- [Minatomirai Railway](https://www.mm21railway.co.jp/global/english/info/)
- [JR East](https://media.jreast.co.jp/articles/1214)
- [Tokyo Metro](https://www.tokyometro.jp/lang_en/station/line_hanzomon/index.html)
- [Hanshin Main Line](https://hanshin.co.jp/station/)
- [JR West](https://www.jr-odekake.net/eki/pdf/stationnumber.pdf)
- [Keikyū](https://www.keikyu.co.jp/ride/kakueki/)

## License

Licensed under the [GNU General Public License v3.0](LICENSE).

## Authors

[Johan Lindqvist](https://github.com/johanokl) and AI.
