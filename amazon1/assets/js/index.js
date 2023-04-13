const panelTabs = document.querySelector('.panel-dynamic');
panelTabs.classList.add('close');

const addDatasetBtn = document.getElementById('addDataset');

const closeBtns = document.querySelectorAll('.closePanel-btn');

const leftPanel = document.querySelector('.panel-modal');
const bottomPanel = document.querySelector('.bottomBarArea');
const messageWell = document.getElementsByClassName('message');
// leftPanel.classList.add('close');
bottomPanel.classList.add('close');
const inspectOpnBtn = document.querySelector('.inspect-btn');
const bottomTable = document.querySelectorAll('.table.tableFill');
bottomTable[0].classList.add('gray');

const openPanels = () => {
  // console.log('leftPanel', leftPanel);
  leftPanel.classList.remove('close');
  leftPanel.classList.add('open');
  bottomPanel.classList.remove('close');
};
const closePanels = () => {
  leftPanel.classList.add('close');
  bottomPanel.classList.add('close');
};

inspectOpnBtn.addEventListener('click', openPanels);

closeBtns.forEach((btn) => {
  btn.addEventListener('click', closePanels);
});

addDatasetBtn.addEventListener('click', () => {
  messageWell[0].classList.add('close');
  panelTabs.classList.remove('close');
});

const cssSelector = document.querySelector('#cssSelector');
const counter = document.querySelector('.counter');
const tableImgUrls = document.querySelectorAll('.img-url');

const productImgs = document.querySelectorAll('.product-img');
const productTitles = document.querySelectorAll('.title');
const productPrices = document.querySelectorAll('.price');
const productDiscounts = document.querySelectorAll('.discount');

productImgs.forEach((img) => {
  img.addEventListener('click', () => {
    cssSelector.setAttribute('value', '.product-img');
    counter.textContent = '8';
    tableImgUrls.forEach((url) => {
      url.classList.add('black');
    });
  });
});

// if (document.querySelector('.panel-modal').classList.contains('open')) {
console.log('leftPanel', leftPanel);
productImgs.forEach((img) => {
  img.addEventListener('mouseover', () => {
    productImgs.forEach((img) => {
      img.classList.add('yellow-border');
    });
    img.classList.add('green-border');
  });
});

productImgs.forEach((img) => {
  img.addEventListener('mouseout', () => {
    img.classList.remove('green-border');
    productImgs.forEach((img) => {
      img.classList.remove('yellow-border');
    });
  });
});

productTitles.forEach((title) => {
  title.addEventListener('mouseover', () => {
    productTitles.forEach((title) => {
      title.classList.add('yellow-border');
    });
    title.classList.add('green-border');
  });
});

productTitles.forEach((title) => {
  title.addEventListener('mouseout', () => {
    title.classList.remove('green-border');
    productTitles.forEach((title) => {
      title.classList.remove('yellow-border');
    });
  });
});

productPrices.forEach((price) => {
  price.addEventListener('mouseover', () => {
    productPrices.forEach((price) => {
      price.classList.add('yellow-border');
    });
    price.classList.add('green-border');
  });
});

productPrices.forEach((price) => {
  price.addEventListener('mouseout', () => {
    price.classList.remove('green-border');
    productPrices.forEach((price) => {
      price.classList.remove('yellow-border');
    });
  });
});

productDiscounts.forEach((discount) => {
  discount.addEventListener('mouseover', () => {
    productDiscounts.forEach((discount) => {
      discount.classList.add('yellow-border');
    });
    discount.classList.add('green-border');
  });
});

productDiscounts.forEach((discount) => {
  discount.addEventListener('mouseout', () => {
    discount.classList.remove('green-border');
    productDiscounts.forEach((discount) => {
      discount.classList.remove('yellow-border');
    });
  });
});
// }
