BLOW TO THE FINISH - how to put it on a phone

1. Host the folder (needed once; phones only install apps from an https address)
   GitHub Pages: create a public repository, upload everything in this folder
   (keep the "fonts" and "icons" folders), then Settings > Pages > Deploy from a
   branch > main > / (root) > Save. The address appears there after a minute or two.

2. Install
   Android (Chrome): open the address, tap Install at the top (or menu > Add to Home screen).
   iPhone (Safari): open the address, Share > Add to Home Screen.
   After the first opening it also works without internet.

To change the marks, edit the line beginning "const FIRST=6, FINISH=10" in index.html,
then raise the number in the CACHE line of sw.js so that phones pick up the change.
