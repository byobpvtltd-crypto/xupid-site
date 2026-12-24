Monthly refresh of the dating app price page.

1. In an empty folder, run `1-get.py`, then `2-parse.py`. They save each app's public store pages plus `all.json`.
2. Prices sit in the "In-App Purchases" block of each `<App>-ios.html`. Ratings are in `all.json` (`hist` is 1 to 5 stars).
3. Update `src/apps-india.json` and write a new `assets/dating-apps-india-YYYY-MM.csv`. Keep the old csv files: the history is the valuable part.
4. Change the dates in `src/guides2.mjs` and `build.mjs`, build, then run `check.py <folder>` from the site root. It must say `bad 0`.
