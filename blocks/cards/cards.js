import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  const iconWrap = document.createElement('div');
  iconWrap.className = 'cards-block-icon';
  const icon = document.createElement('img');
  icon.src = `${window.hlx.codeBasePath}/blocks/cards/image/card-icon.png`;
  icon.alt = 'Credit card';
  icon.loading = 'lazy';
  iconWrap.append(icon);

  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else div.className = 'cards-card-body';
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
<<<<<<< HEAD
  block.replaceChildren(ul);
=======
  block.textContent = '';
<<<<<<< HEAD
  block.append(ul);
>>>>>>> 0d3548e (Initial commit)
=======
  block.append(iconWrap, ul);
>>>>>>> c3067c0 (feat(cards): add block icon image and render above card grid)
}
