How to add videos and certificates to this site

Videos
- Open `lib/content.ts` and find the `videos` export.
- Add an object with these fields:
  - `title`: string
  - `date`: string (optional)
  - `thumbnail`: path to image in `public/assets/` (optional)
  - `embed`: iframe URL (e.g. `https://www.youtube.com/embed/VIDEO_ID`)
  - `description`: short text
- Save and the `AI Studio` section will show your video (if `embed` is provided).

Certificates
- Open `lib/content.ts` and find the `certificates` export.
- Add an object with these fields:
  - `name`: certificate title
  - `issuer`: issuing organization
  - `date`: YYYY-MM or year
  - `link`: (optional) URL to credential verification or certificate
  - `file`: (optional) place a PDF in `public/resume/` and put the relative path here
- Save and the `Resume` page will list your certifications.

Files and uploads
- Put certificate PDFs in `public/resume/` and images in `public/assets/`.
- Update `profile.resume` in `lib/content.ts` if you replace the resume PDF.

Project screenshots
- Place screenshot images (PNG/JPG) in `public/assets/` (example: `public/assets/churn-1.png`).
- In `lib/content.ts`, locate the project object inside the `projects` array and add the image paths to `screenshots`, e.g.:

```js
screenshots: ["/assets/churn-1.png", "/assets/churn-2.png"]
```

The project case study page will automatically render these images in the "Screenshots" section.

If you'd like, paste your certificate names, issuer, dates, and any video embed URLs here and I will add them to the site for you.