# Madume Farm

Website for Madume Farm, Marondera, Zimbabwe.

## Current website

https://madume-farm.the-tasseoma-1204.chatgpt.site

The deployed website currently requires the owner's ChatGPT sign-in.

## Features

- Responsive farm and produce pages
- Searchable and filterable produce catalogue
- Multi-product quotation requests
- Gallery with category filters and lightbox
- Password-protected product, gallery and contact administration
- Enquiries stored in Cloudflare D1
- Optional configurable email notifications

## Technology and hosting

React, TypeScript and Vinext, deployed as a Cloudflare Worker with D1. GitHub stores the source code. GitHub Pages is static hosting and cannot execute the application's API routes, database or administrator backend.

## Development

Requires Node.js 22.13 or newer. Run `npm ci`, then `npm run dev`. See the scripts and hosting manifest for the existing Sites deployment integration.

Set an `ADMIN_PASSWORD` secret for the administrator login. Optional email notifications require `RESEND_API_KEY`, `EMAIL_FROM`, and a recipient email configured in the administration area. Keep secrets in the hosting environment; do not commit them.

Database schema is in `db/schema.ts`; the initial migration is in `drizzle/`. Apply migrations to your D1 database before running API routes.

## Business information

Only the supplied farm name, location and produce catalogue are represented. Availability, contact details and social accounts remain configurable. Photographs are explicitly illustrative stock photos.
