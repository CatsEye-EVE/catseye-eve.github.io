# catseye-eve.github.io

The organization site of [Cat's Eye](https://github.com/CatsEye-EVE/CatsEye): it sends visitors on to the map at
https://catseye-eve.github.io/CatsEye/ and holds robots.txt for the whole host (search engines and AI search tools welcome,
AI training crawlers asked to stay out).

`d/` is the D-scan page, https://catseye-eve.github.io/d/, for players who only need the d-scan and local reader. It is a shell:
`d/boot.js` runs the app's own files from `/CatsEye/app/` (`app/dscan-page.js` in the CatsEye repository), so the page
follows each Cat's Eye release. If those files cannot load, it opens the full app with the same link.

`sitemap.xml` lists the D-scan page for search engines; the map's own sitemap (`/CatsEye/sitemap.xml`) is made with each build of the
CatsEye repository and can only hold addresses below `/CatsEye/`. robots.txt names both.

`c852ce653cbf3849ca9b15fdc10f460d.txt` is the public IndexNow key: it shows Bing, Naver, Yandex and others that reports about changed pages come from this site.
The CatsEye repository sends them after each deploy (`tools/indexnow.js`, same key), also for the pages in `sitemap.xml` here, whose
`lastmod` says when they changed. A search engine asks for the file again, so it stays; on another host it has to lie at the root there too.
