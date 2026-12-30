// Discourages casual saving of images. It cannot stop screenshots or direct file access.
const isImage = (target: EventTarget | null) =>
  target instanceof Element && target.closest('img, picture, video') !== null;

for (const type of ['contextmenu', 'dragstart'] as const) {
  document.addEventListener(type, (event) => {
    if (isImage(event.target)) event.preventDefault();
  });
}
