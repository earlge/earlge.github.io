GEORGES PECQUET PORTFOLIO
=========================

START HERE
----------

You can update the website with the local Portfolio Editor without changing
JavaScript code:

1. Open the SITE folder.
2. Double-click portfolio-editor.html. It should open in your web browser.
3. Make and check your changes in the editor.
4. Download the updated portfolio-content.js and replace the old file in SITE.
5. Open or reload index.html to see the saved website.

The editor does not upload your work anywhere, move or delete image files,
or change the original content file by itself. Changes stay in the browser
until you download the replacement file. Keep a backup of the current
portfolio-content.js before replacing it.

If double-clicking the editor does not work, right-click portfolio-editor.html
and choose Open with, then select Chrome, Edge, Firefox, or Safari. The
website and editor use no build step or software installation. The Asap font
loads from Google Fonts when you are online; a system font is used offline.


THE EDITOR PAGE
---------------

ARTIST AND HOMEPAGE
  Artist name
    Changes the artist name displayed in the website navigation.

  Featured work
    Changes the home page's image, title, and optional caption. The preview
    shows whether the image path can be loaded. Choose or drop an image in the
    image area to fill in a suggested path automatically.

ABOUT AND CONTACT
  Experiences
    Edit the Expériences page entries in order. Change each role or position,
    and put each detail on its own line. Use Add experience to create an entry,
    the arrows to reorder entries, or Remove to delete one.

  About me
    Edit the text shown on the À propos page. Use Show “À propos” in the menu
    to hide or restore its menu link without deleting the page or text. Line
    breaks entered in the editor are kept on the website.

  Contact text
    Add optional free text above the email and phone links. Line breaks are
    kept. Leave the field empty to show only the contact links.

  Email and Phone
    Edit the optional email and phone links. Clear either field to hide that
    link from the Contact page.

ARTWORK AND CATEGORIES
  Category
    Choose a category to edit its title and works. Photographies, Vidéos, and
    Expositions have an additional project list; the other categories keep
    their direct gallery list.

  Menu order
    Select a category and use Move up or Move down to change its position
    among the gallery categories in the website's left menu. Its current
    position and the number of categories appear next to the buttons. The
    other menu links keep their order.

  Category title
    Changes the category title and its matching menu label. Keep the title
    non-empty. The category's internal id does not change.

  Add category
    Enter a title and select Create category. The editor makes an empty
    gallery and a matching menu entry, then selects the new category. It
    generates a unique URL-safe id from the title; accented letters are
    converted to plain letters where possible. New categories are appended
    to the end of the left menu.

  Delete category
    Removes the selected category, its menu item, and its work entries from
    the editor's saved content. For a project category, this also removes all
    its projects and their works. The editor asks for confirmation and reports
    how many work entries will be removed. Image and video files remain in
    SITE. The last remaining category cannot be deleted.

  Projects (Photographies, Vidéos, and Expositions only)
    These three menus open a project index on the website. Each project card
    shows a thumbnail and, when provided, a title. Selecting a card opens that
    project's horizontal gallery; use the category link above the gallery to
    return to the project index.

  Peintures gallery
    The Peintures page shows one large selected painting at a time. Use the
    arrows or keyboard left/right keys to move through the works, or choose a
    image-only thumbnail in the horizontal strip at the bottom. Sold works
    have a red dot on their thumbnail. The selected painting's title, details,
    and Sold marker appear with the large image.

  Add project
    Create a project in the selected menu, then select it to edit its optional
    title, caption, thumbnail, and works. Leave the title or caption blank to
    omit it from the project card. The caption appears below the title in the
    same style as artwork captions. Use the up/down controls beside the project
    selector to change its position in that category; this is also the order
    shown on the website's project index.

  Project text
    Projects in Photographies, Vidéos, and Expositions can have optional
    multi-line text shown below their works, aligned with the left edge of the
    gallery and preceded by a bullet. Leave it blank to hide the text.

  Project thumbnail
    Choose or drop an image to suggest its path and preview it temporarily.
    Copy the image into SITE before running the content check. If the thumbnail
    path is empty, the first image or video poster in that project's works is
    used automatically. A project with no thumbnail and no image/poster shows
    a placeholder on the website and an advisory warning in the editor.
    Thumbnails display in a horizontal 3:2 frame. The image is center-cropped to
    fill the frame; the original image file is not changed.

  Delete project
    Removes the selected project and its works from the saved portfolio. Its
    image and video files are not deleted. The editor asks for confirmation.

  Works in a project
    Add, edit, reorder, and remove works in the currently selected project
    using the same controls described below. Each project has its own separate
    horizontal gallery. Use Add several works at once to choose or drop multiple
    images; each becomes a separate untitled work in file order. First copy the
    images into the project image folder shown in the editor. Then choose or
    drop those copies; the editor adds their paths but does not copy files.
    The Peintures menu and other categories remain direct galleries and do not
    use projects.

  Add a work
    Adds a work to the selected direct-gallery category or currently selected
    project. Title and caption fields are hidden by default; use + Add title or
    + Add caption to reveal either optional field. Choose Image, Video, or Text
    only:
      Image     Adds a still image and its optional title/caption.
      Video     Adds a video. In Vidéos, Vimeo is the default source; other
                categories use local video files.
      Text only Adds a caption without an image or video.
    In Vidéos, paste a Vimeo single-video share or player link. The editor
    previews it and saves a player link for the website. Keep the privacy code
    in unlisted-video links and allow embedding in the Vimeo video settings.
    Select Video file to keep using a local MP4/WebM file instead. Vimeo
    controls its own player thumbnail; use the project's thumbnail setting for
    the project index. To convert an existing local video, edit the work and
    change Video source to Vimeo link.
    In Peintures, the per-work Sold option shows a 10px dark-red dot to the
    left of the title. It can also be enabled when the title is blank.
    For a single Image work or video poster, choose or drop one image in the
    matching image area. The editor fills in a suggested path and previews that
    local file temporarily. You still need to copy the file into SITE before
    the website can use it.

  Existing work
    Use Edit to change its details, the up/down arrows to change its order,
    or Remove to remove it from the website. Removing a work does not delete
    its image or video file. In a project gallery, Edit opens the form directly
    below the selected work; adding a new work keeps the form below the list.

  Save or cancel an open work form before checking or downloading. The editor
  warns before discarding unsaved work when you switch categories or open
  another work.

CONTENT CHECK
  Check content checks that menu categories match galleries, titles are
  present, paths are inside the SITE folder, and referenced images/videos
  can be loaded. Errors must be fixed before downloading. Warnings are
  advisory; for example, a video file extension other than MP4 or WebM may
  not work in all browsers.

SAVE YOUR CHANGES
  1. Select Check content and read the results.
  2. Fix each error, then check again.
  3. Select Download updated content.
  4. In your Downloads folder, locate portfolio-content.js.
  5. Copy it into SITE, replacing the existing portfolio-content.js.
  6. Reload index.html. If the old version still appears, close and reopen
     the page or use your browser's reload button.

The editor validates the data before downloading. It never writes over the
original file directly because browsers do not have permission to replace
project files automatically.

If you edit anything after a successful check, check again before saving. If
you click Download without a current check, the editor checks first and asks
you to click Download once more when the content is valid. This lets the
browser start the save from a direct click reliably.


ADDING IMAGE OR VIDEO FILES
---------------------------

The editor updates the content list, but you must copy each media file into
the SITE folder yourself before using its path.

Using the editor's media areas:
  1. Drag one image or MP4/WebM video file onto the matching drop area, or
     click the area to choose a file. Video posters and project thumbnails use
     image files. In a selected project, first copy multiple images to the
     project image folder shown in the editor, then choose or drop those copies
     in Add several works at once. It creates one work per image.
  2. The editor fills in the relative path automatically and shows a temporary
     preview from the selected file. In a project, it uses that menu's
     project-specific folder. In a direct gallery, it keeps the folder from
     the current media path when there is one; otherwise it uses the standard
     folder for that media type. The file is not copied or moved.
  3. Copy the original file into the folder shown below the path. For example,
     a painting drop suggests images\paintings\; copy the file there. Do not
     edit the path unless you intentionally want to store the file elsewhere.
  4. Run Check content after copying. The temporary preview only lasts while
     the editor page is open; validation checks that the real file exists at
     the suggested path.

The browser can read the selected file's name, but it cannot discover its
original folder or copy it into SITE. The editor builds a destination path
inside SITE. For project-based menus, it uses the menu and the project's
stable id as folders:

  Photographies image    images\photographs\<project-id>\
  Vidéos video           videos\<project-id>\
  Vidéos poster/thumbnail images\videos\<project-id>\
  Expositions image      images\exhibitions\<project-id>\

For example, dropping `wall-view.jpg` into the Paris Orléans project suggests
`images/photographs/paris-orleans/wall-view.jpg`. Create that project folder
if it does not exist, then copy the original file into it. Project folders
keep their name if you later change the displayed project title because they
use the stable project id.

Direct galleries keep their existing conventions: Peintures uses
images\paintings\, Photographies uses images\photographs\, Expositions uses
images\exhibitions\, and new or other categories use images\. A direct-gallery
image, poster, or video keeps its current folder when it has one; otherwise
images use the category's standard folder and videos use videos\. A featured
image keeps its current image folder or uses images\.

Use the existing folders:
  images\paintings\     Painting images
  images\photographs\   Photography images
  images\videos\        Video project thumbnails and poster images
  images\exhibitions\   Exhibition views and documentation
  videos\               Video files, with project subfolders for projects

Example: copy a painting named blue-room-2026.jpg into
SITE\images\paintings\. In the editor, add a work in Peintures and enter:

  images/paintings/blue-room-2026.jpg

Paths are written relative to the SITE folder and use forward slashes, even
on Windows. Simple filenames with lowercase letters and hyphens are easiest
to manage. The editor safely encodes spaces and special characters in the
automatically generated path; keep the original filename unchanged when
copying it. Keep the path and actual filename identical, including the file
extension. The editor will report a missing file if it cannot load the path.

For a new category, choose the appropriate existing folder or create a
clearly named folder under SITE. Enter the complete relative path; the editor
does not guess which folder or medium belongs to your category.

For a video, copy an MP4 or WebM into SITE\videos\ and enter its path, such
as videos/installation-2026.mp4. MP4 with H.264 video is the most widely
compatible option. A poster image is optional; copy it into an images folder
and enter its path in the Video form.

JPG, PNG, and WebP are suitable image formats in modern browsers. Web-
optimized images around 1600 pixels on the longest edge are usually enough.
The website scales images to fit the page, so changing the source image's
pixel dimensions is not necessary to change its display size.

OPTIMIZING IMAGES
-----------------

After adding or changing image works, run optimize-portfolio-media.ps1 from
the SITE folder. For the one-click option, double-click
`Optimize portfolio images.exe` in SITE. Keep the `.exe` beside
`optimize-portfolio-media.ps1`; after copying media into SITE and replacing
`portfolio-content.js` with the updated file from the editor, double-click the
launcher. It runs the same script and keeps the window open so you can see any
errors or results. The launcher uses a process-only execution-policy bypass
and does not change Windows settings.

You can also run the script manually from the SITE folder in PowerShell:

  powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\optimize-portfolio-media.ps1

The script resizes referenced images larger than 2400 pixels on the longest
edge, creates 640-pixel thumbnail copies for the painting strip and project
cards, and preserves embedded color profiles. Full-resolution originals that
are resized are saved beside SITE in the "Portfolio media originals" folder.
The current archive also contains unused images with their original folder
paths; restore them to SITE if you want to add them to the portfolio. Do not
copy the archive into the published website. The website continues to work if
a thumbnail copy is missing; it falls back to the full image.

The script works with JPG, JPEG, and PNG images on Windows. The editor still
references the regular image filenames; run the script after saving updated
content so new images also receive optimized copies.

The `.exe`, `.cs`, and `.ps1` files are local maintenance tools; they are not
needed for the published website.


WHAT THE EDITOR DOES NOT CHANGE
-------------------------------

The editor can add, rename, and delete categories. New categories start empty
and appear at the end of the menu. It does not reorder categories. The editor
keeps each gallery and its menu entry linked by a matching id. Photographies,
Vidéos, and Expositions use nested projects; other categories, including
Peintures, remain direct galleries.

The editor manages the artist name, home page featured work, biography,
contact text and contact links, gallery titles, categories, and works inside
galleries. It does not edit the experience list, existing menu order, font,
colors, layout, or image display sizes. Those settings remain in the files
described below.


PROJECT FILES
-------------

index.html
  The website entry point. Open this to view the portfolio.

portfolio-editor.html
  The editing tool. Open this to manage content using forms.

portfolio-editor.js and portfolio-editor.css
  The editor's behavior and appearance. You normally do not need to edit
  these files.

portfolio-content.js
  The saved artist details, menu, categories, and works. The editor creates
  a replacement for this file when you download your changes.

portfolio-app.js
  Builds the website from portfolio-content.js. Leave this alone unless you
  want to change how the website works.

optimize-portfolio-media.ps1
  Creates screen-sized images and small thumbnail copies, while saving any
  resized full-resolution originals outside SITE.

Optimize portfolio images.exe
  One-click launcher for optimize-portfolio-media.ps1. Keep it beside the
  PowerShell script in SITE.

optimize-portfolio-media-launcher.cs
  Source code for the one-click Windows launcher.

portfolio.css
  The website's fonts, colors, layout, image sizes, and responsive styling.
  Comments in the file explain its sections.

source-materials\georges-pecquet-original-portfolio.pdf
  The original portfolio PDF, kept for reference.


CHANGING THE WEBSITE'S LOOK
----------------------------

Open portfolio.css in a plain-text code editor such as Notepad. Its :root
section near the top contains the most-used settings, including:
  --font-family                 Main typeface
  --artist-name-size            Artist name size
  --navigation-size             Menu label size
  --caption-size                Caption and small-heading size
  --accent-color                Selected menu item color
  --sidebar-width               Desktop menu width
  --sidebar-left-padding        Menu distance from the left edge
  --sidebar-top-offset          Vertical position of the desktop menu
  --home-image-width            Featured image width
  --home-image-max-width        Maximum featured image width
  --home-image-max-height       Maximum featured image height
  --home-image-top-offset       Vertical position of the featured image
  --gallery-slide-width         Width of each gallery item
  --gallery-slide-max-width     Maximum gallery item width
  --gallery-image-max-height    Maximum height of gallery images and videos
  --gallery-gap                 Space between gallery items
  --gallery-top-offset           Vertical position of gallery content

Phone-specific values are in the :root section inside the
"@media (max-width: 760px)" block near the bottom of portfolio.css.

Gallery works scroll horizontally with one work centered at a time. The first
work starts centered; click a neighboring work, use the arrow buttons or
keyboard arrow keys, or swipe/trackpad-scroll to move through a gallery.
Gallery sizing is independent of the home page image sizing. To crop one work
differently, make a cropped copy in an image editor, put it in the appropriate
folder, and update that work's image path in the editor.


EDITING THE DATA FILE BY HAND
------------------------------

Most content changes are easier and safer in the editor. If you edit
portfolio-content.js yourself, open it in a plain-text code editor, not a
word processor. Keep the quotes, commas, braces, and brackets in place.
Make a backup before editing. The editor can check your changes afterward.

Each gallery item has a title and may have a detail caption and one media
path. Examples:

  {
    title: "Blue room",
    detail: "2026, oil on wood, 30 x 40 cm",
    image: "images/paintings/blue-room-2026.jpg"
  }

  {
    title: "Installation",
    detail: "2026, 2 min 30 sec",
    video: "videos/installation-2026.mp4",
    poster: "images/photographs/installation-poster.jpg"
  }

The detail, image, video, and poster values are optional as appropriate.
An item without image or video is displayed as a text-only caption. Do not
guess a work's medium; use the editor's Text only option if it is unclear.
