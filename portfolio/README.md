# Srikanth Jangeti – Full-Stack Software Engineer Portfolio

A professional portfolio website showcasing enterprise applications, secure authentication systems, and scalable web solutions built with React, Node.js, and PostgreSQL.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/

## Edit your content
All text, links and project details live in `src/data.js`.

## Add screenshots
Put images in `public/images/` with these names (16:10 works best):
`hrms.jpg`, `invoice-crm.jpg`, `ops.jpg`, `vutkala.jpg`, `elyon.jpg`. Until a file exists, the card shows a dashed placeholder. `srikanth.jpg` and `hits-aiml.jpg` are already included.

## Resume
`public/Srikanth_Jangeti_Resume.pdf` is your uploaded resume. Replace it once you have corrected the Elyon entry.

## Contact form
Without configuration it opens the visitor's email app addressed to you. To receive messages directly, build a small endpoint that accepts JSON `{name,email,message}` and emails you (for example Express + Nodemailer), then set `VITE_CONTACT_ENDPOINT` in `.env`.

## Deploy on Hostinger (Nginx)
Run `npm run build`, upload the contents of `dist/` to the site root, and use `try_files $uri /index.html;` in the Nginx location.
