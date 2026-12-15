# Master Sound

Master Sound-ის ვებსაიტი: ხმის, განათების, სცენისა და გადახურვის გაქირავება ღონისძიებებისთვის.

სტატიკური საიტია (build-ის გარეშე) და Vercel-ზეა განთავსებული.

- `index.html` — მთელი საიტი
- `favicon.svg`, `robots.txt`, `vercel.json` — ხატულა, ძებნის სისტემები, ჰოსტინგის პარამეტრები

## კონტაქტების შევსება

`index.html`-ში, `<script>` ბლოკის დასაწყისში:

```js
const PHONE = '995555123456';        // WhatsApp ნომერი, მხოლოდ ციფრები
const EMAIL = 'info@mastersound.ge'; // ელფოსტა
```
