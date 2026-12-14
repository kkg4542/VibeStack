---
slug: pdf-editor-ipad-no-subscription
path: /apps/onceleaf/pdf-editor-ipad-no-subscription
title: "PDF editor for iPad without a subscription – Onceleaf PDF"
metaDescription: "Mark up, sign and fill PDFs on iPad for free. OCR, real redaction, compare and Word export are one $14.99 purchase you keep. No subscription, no account, files stay on your device."
lastReviewed: 2026-12-14
status: draft (branch promo/app-landing-pages, not merged, not deployed)
---

# A PDF editor for iPad you pay for once

Most PDF editors on iPad now sell their full feature set as a yearly plan. **Onceleaf PDF** works the other way:
reading, marking up, signing and filling forms are free, and the advanced tools are **one $14.99 purchase you keep**.
No subscription, no account, no ads.

[Download Onceleaf PDF on the App Store](https://apps.apple.com/app/id6842332933) · Free · Full Version one-time $14.99 · iPad and iPhone, iPadOS/iOS 18 or later

## 1. Pay once
- The Full Version is a single in-app purchase, not a subscription. There is nothing to renew or cancel.
- It is one purchase for the app on both iPad and iPhone (same Apple Account; restore it on the other device from the
  purchase screen).
- Everyday work costs nothing: highlighting, Apple Pencil, signatures and form filling are free and stay free.

## 2. No account
- There is no sign-up, no login and no password to reset. Open the app and open a PDF.
- No ads.

## 3. Your files stay on your device
- Onceleaf opens your PDFs where you already keep them: on the iPad, or in your own iCloud Drive through the Files app.
- Onceleaf has no server of its own. Text recognition (OCR), redaction and document comparison run on the iPad with
  Apple's built-in frameworks; your document is not uploaded anywhere to process it.
- Real redaction (Full Version) permanently removes the marked areas from the page itself; they are not just covered
  with a black box.

## What is free
- Highlight, underline and strikethrough that snap to whole words
- Pen, pencil and marker for Apple Pencil (write with the Pencil, move the page with your finger), eraser and lasso
- Text boxes, notes, and a signature you draw once and place anywhere
- Fill in form fields and checkboxes
- Tabs: keep several PDFs open and switch with one tap
- Reorder, rotate and delete pages; add photos or other files as pages; straighten tilted scans
- Shapes, stamps (Approved, Confidential, Draft), print, share by Mail, Messages or AirDrop

## What the one-time Full Version adds
- Text recognition (OCR): scanned pages become searchable and selectable
- Real redaction
- Compare two versions of a document and see the changed words
- Turn a plain PDF into a fillable form
- Export to Word (.docx)
- Fix Text: rewrite a line in the page's own font and size
- Place pictures on a page; compress PDFs (several at once); password-protected copies; export selected pages; page
  numbers, headers and watermarks

## What other iPad PDF apps charge (US prices, checked December 14, 2026)
Prices only; we are not rating other apps. They change often, so follow the links for today's numbers.

| App | Free option | Paid options |
|---|---|---|
| **Onceleaf PDF** | Markup, Pencil, signatures, forms, page organizing, tabs | **$14.99 once** (Full Version) |
| PDF Expert (Readdle) | Free download | Essential **$49.99/year**, Pro **$79.99/year** (iPhone, iPad, Mac and Web); Lifetime $139.99 is "Mac version only" — [pdfexpert.com/pricing](https://pdfexpert.com/pricing) |
| Goodnotes | Free plan "Up to 3 files" | Essential **$11.99/year**, Pro **$35.99/year**, AI Pass +$9.99/month — [goodnotes.com/pricing](https://www.goodnotes.com/pricing) |
| Adobe Acrobat Reader | Free download | In-app purchases listed include "Acrobat Premium – Yearly" $69.99 and "Acrobat Premium – Monthly" $14.99 — [App Store listing](https://apps.apple.com/us/app/acrobat-reader-pdf-editor/id469337564) |
| PDFgear | Free ("completely free and without signing up", per the developer) | No in-app purchases listed on the US App Store — [pdfgear.com](https://www.pdfgear.com/), [App Store listing](https://apps.apple.com/us/app/pdf-gear-pdf-editor-reader/id6465897558) |

If you mainly need a free editor and are comfortable with how a free app is funded, PDFgear is worth a look. If you
want the advanced tools without a yearly bill, that is what Onceleaf is for.

## When Onceleaf is not the right fit
- You need Windows, Android or a web version. Onceleaf is iPad and iPhone (a separate Mac app is in App Store review).
- You need real-time collaboration or a team plan.
- You want an AI assistant inside your PDF app. Onceleaf has none.
- You need the app in a language other than English or Korean.

## FAQ
**Is Onceleaf PDF a subscription?**
No. The app is free and the Full Version is a single $14.99 in-app purchase that you keep.

**Do I need an account?**
No. There is no account and no login.

**Are my documents uploaded?**
No. Onceleaf has no server. OCR, redaction and comparison run on your device with Apple's built-in technology.

**Does it work with Apple Pencil?**
Yes. Write with the Pencil and move the page with your finger.

**Is there a Mac version?**
Yes, as a separate pay-once app. It is in App Store review; this page will link to it once it is live.

---
<!-- Editor notes (remove before publishing):
- Owner rule (2026-12-14): no head-to-head with PDF Expert, no side-by-side screenshots, no design claims, no rating
  table. The price table above is prices only, each with a source. Do not add a features/✓✗ matrix.
- Use only Onceleaf's own screenshots on this page (public/apps/onceleaf/*.jpg). Do not show other apps.
- Claims checked against the repo (PDFer @ bd28fd7) and DONE.md: only Apple frameworks imported (StoreKit, Vision,
  PDFKit); no third-party SDKs; the only network use is StoreKit and App Store links (iOS/App/Store.swift); OCR =
  Vision VNRecognizeTextRequest (Sources/PDFer/Engine/OCR.swift); files opened in place from Files/iCloud Drive
  (iOS/App/PDFFile.swift, Tabs.swift); IAP com.hyunjun.onceleaf.pro $14.99 (ASC API 2026-12-14); universal iPhone+iPad
  target (iOS/project.yml TARGETED_DEVICE_FAMILY "1,2"); minimum iOS 18.0 (iTunes lookup).
- Not verified: App Store privacy label text for Onceleaf (not readable via API) — so the page does not quote it.
- "one purchase on iPad and iPhone": true for a universal app's non-consumable on the same Apple Account; the Mac app is
  a separate product.
- Competitor prices: pdfexpert.com/pricing and goodnotes.com/pricing fetched 2026-12-14 (copies in
  ~/app-sales/promo/2026-12-14-discovery/pdfexpert-pricing-2026-12-14.txt); Acrobat IAP names/prices from the App Store
  page the same day. Re-check all prices on publish day and update lastReviewed.
-->
