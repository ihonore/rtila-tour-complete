const panelTabs = document.querySelector('.panel-dynamic');
panelTabs.classList.add('hide');
const saveBtn = document.querySelector('.save-btn');
const save = document.querySelectorAll('.save-btn button');

const addDatasetBtn = document.getElementById('addDataset');
const addCommandBtn = document.getElementById('addCommand');

const addCmd = document.getElementById('addCmd');
const cancelCmd = document.getElementById('cancelCmd');

const openPanelsDiv = document.querySelector('.panel-btns');

const closeBtns = document.querySelectorAll('.closePanel-btn');

const leftPanel = document.querySelectorAll('.panel-modal');
const leftPanelContent = document.querySelectorAll('.leftPanel');
const inspectionPanel = document.getElementsByClassName(
  'panel-modal inspection'
);
const automationPanel = document.getElementsByClassName(
  'panel-modal automation'
);
const bottomPanel = document.querySelector('.bottomBarArea');
const messageWell = document.getElementsByClassName('message');

const cssSelector = document.querySelector('#cssSelector');
const counter = document.querySelector('.counter');
const tableImgUrls = document.querySelectorAll('.img-url');

const productImgs = document.querySelectorAll('.product-img');
const productTitles = document.querySelectorAll('.title');
const productPrices = document.querySelectorAll('.price');
const productDiscounts = document.querySelectorAll('.discount');

const carouselInner = document.querySelector('.carousel-inner');
const carouselOuter = document.querySelector('.carousel-outer');

leftPanel.forEach((panel) => panel.classList.add('hide'));

bottomPanel.classList.add('hide');
const inspectOpnBtn = document.querySelector('.inspect-btn');
const automationOpnBtn = document.querySelector('.automation-btn');

const bottomTable = document.querySelectorAll('.table.tableFill');
const addCmdContainer = document.querySelectorAll('.actions.well');
addCmdContainer[0].classList.add('hide');
bottomTable[0].classList.add('gray');

// Custom usetiful Button
const usetifulBtn = document.querySelector('.usetifulBtn');
const showUsetifulBtn = () => {
  usetifulBtn.textContent = 'Restart From 1st STEP';
  usetifulBtn.href = 'https://rtila.com/tour/';
  usetifulBtn.classList.add('btn-visible');
};

const openInspectionPanel = () => {
  openPanelsDiv.classList.add('hide');
  inspectionPanel[0].classList.remove('hide');
  bottomPanel.classList.remove('hide');
  saveBtn.classList.toggle('hide');
  saveBtn.style.cssText = 'bottom:15rem';
  productImgs.forEach((img) => img.classList.remove('borderless'));
  productTitles.forEach((title) => title.classList.remove('borderless'));
  productPrices.forEach((price) => price.classList.remove('borderless'));
  productDiscounts.forEach((discount) =>
    discount.classList.remove('borderless')
  );
  carouselInner.classList.remove('borderless');
  carouselOuter.classList.remove('borderless');
};
const openAutomationPanel = () => {
  openPanelsDiv.classList.add('hide');
  productImgs.forEach((img) => img.classList.add('borderless'));
  productTitles.forEach((title) => title.classList.add('borderless'));
  productPrices.forEach((price) => price.classList.add('borderless'));
  productDiscounts.forEach((discount) => discount.classList.add('borderless'));
  carouselInner.classList.add('borderless');
  carouselOuter.classList.add('borderless');
  automationPanel[0].classList.remove('hide');
  saveBtn.classList.toggle('hide');
  saveBtn.style.cssText = 'bottom:8rem';
};
const closePanels = () => {
  openPanelsDiv.classList.remove('hide');
  leftPanel.forEach((panel) => panel.classList.add('hide'));
  bottomPanel.classList.add('hide');
  saveBtn.classList.toggle('hide');
};

saveBtn.addEventListener('click', () => {
  save[0].textContent = 'Saving...';
  closePanels();
  setTimeout(() => {
    save[0].textContent = 'Save';
  }, 800);
});

inspectOpnBtn.addEventListener('click', openInspectionPanel);
automationOpnBtn.addEventListener('click', openAutomationPanel);

closeBtns.forEach((btn) => {
  btn.addEventListener('click', closePanels);
});

addDatasetBtn.addEventListener('click', () => {
  messageWell[0].classList.add('hide');
  panelTabs.classList.remove('hide');
});
addCommandBtn.addEventListener('click', () => {
  addCmdContainer[0].classList.remove('hide');
  messageWell[1].classList.add('hide');
  leftPanelContent[1].style.backgroundColor = '#6e6767';
});
cancelCmd.addEventListener('click', () => {
  messageWell[1].classList.remove('hide');
  addCmdContainer[0].classList.add('hide');
  leftPanelContent[1].style.backgroundColor = '#f9f9f9';
});

const selectionState = {
  ImgSelected: false,
  carouselSelected: false,
};

productImgs.forEach((img) => {
  img.addEventListener('click', () => {
    console.log(selectionState.carouselSelected);
    if (selectionState.carouselSelected) {
      cssSelector.setAttribute('value', '.img');
      counter.textContent = '9';
      tableImgUrls.forEach((url) => {
        url.classList.add('black');
      });
    }
  });
});

productImgs.forEach((img) => {
  img.addEventListener('click', () => {
    productImgs.forEach((img) => {
      img.classList.add('yellow-border');
    });
    carouselInner.classList.add('yellow-border');
    img.classList.toggle('green-border');
    selectionState.ImgSelected = true;
    selectionState.carouselSelected = true;

    if (selectionState.carouselSelected) {
      cssSelector.setAttribute('value', '.img');
      counter.textContent = '9';
      tableImgUrls.forEach((url) => {
        url.classList.add('black');
      });
    } else {
      cssSelector.setAttribute('value', '.product-img');
      counter.textContent = '8';
      tableImgUrls.forEach((url) => {
        url.classList.add('black');
      });
    }
  });
});

productImgs.forEach((img) => {
  img.addEventListener('mouseover', () => {
    img.classList.add('yellow-border');
  });
});

productImgs.forEach((img) => {
  img.addEventListener('mouseout', () => {
    !selectionState.ImgSelected && img.classList.toggle('yellow-border');
  });
});

carouselOuter.addEventListener('click', () => {
  if (selectionState.carouselSelected) {
    carouselInner.classList.remove('yellow-border');
    carouselOuter.classList.remove('red-border');
    selectionState.carouselSelected = false;

    cssSelector.setAttribute('value', '.product-img');
    counter.textContent = '8';
    tableImgUrls.forEach((url) => {
      url.classList.add('black');
    });
  }
});

carouselOuter.addEventListener('mouseover', () => {
  if (selectionState.carouselSelected) {
    carouselOuter.classList.add('red-border');
  }
  if (!selectionState.carouselSelected) {
    carouselOuter.classList.add('yellow-border');
  }
});
carouselOuter.addEventListener('mouseout', () => {
  if (selectionState.carouselSelected) {
    carouselOuter.classList.remove('red-border');
  }
  carouselOuter.classList.remove('yellow-border');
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

// Dynamically assigning options based on selected radiobutton
const select = document.getElementById('actionsSelection');

const actionOptions = `
<option selected>Alert message</option>
<option>Break loop</option>
<option>Change page size</option>
<option>Clear cookies</option>
<option>Close page</option>
<option>Command folder</option>
<option>Desktop notification</option>
<option>Download page</option>
<option>Execute a command</option>
<option>Extract results</option>
<option>Go to URL</option>
<option>Go forward to next page</option>
<option>Go back to previous page</option>
<option>Execute Javascript code</option>
<option>Log message</option>
<option>Mock location</option>
<option>Reload page</option>
<option>Rotate proxy</option>
<option>Save as PDF</option>
<option>Stop automation</option>
<option>Send request</option>
<option>Slack notification</option>
<option>Solve reCAPTCHA</option>
<option>Switch browser identity</option>
<option>Take screenshot</option>
<option>Wait navigation</option>
<option>Wait time</option>`;

const eventOptions = `
<option selected>Click on an element</option>
<option>Double click on an element</option>
<option>Check radio input</option>
<option>Hover mouse over element</option>
<option>Scroll element</option>
<option>Populate text field</option>
<option>Press a keyboard key</option>
<option>Set checkbox state</option>
<option>Set dropdown value</option>
<option>Upload file</option>
<option>Wait for element to appear</option>`;

const crawlerOptions = `
<option selected>Internal links</option>
<option>External links</option>
<option>Mix (internal & external links)</option>`;

const variableOptions = `
<option selected>Connfirm (dialog box)</option>
<option>Dynamic (javascript code)</option>
<option>Input (prompt box)</option>
<option>List (multiple values)</option>
<option>Selector (DOM element)</option>
<option>Static (fixed value)</option>
<option>Advanced (CDP session)</option>`;

const conditionOptions = `<option selected>Compare variables</option>`;

const loopOptions = `
<option selected>Infinite</option>
<option>For</option>`;

const radioButtons = document.querySelectorAll("input[name='optionsRadios']");
for (const radioBtn of radioButtons) {
  radioBtn.addEventListener('click', () => {
    let output = `<option disabled>-- select a command --</option>`;
    switch (radioBtn.value) {
      case 'action':
        output += actionOptions;
        select.innerHTML = output;
        break;
      case 'event':
        output += eventOptions;
        select.innerHTML = output;
        break;
      case 'crawler':
        output += crawlerOptions;
        select.innerHTML = output;
        break;
      case 'variable':
        output += variableOptions;
        select.innerHTML = output;
        break;
      case 'condition':
        output += conditionOptions;
        select.innerHTML = output;
        break;
      case 'loop':
        output += loopOptions;
        select.innerHTML = output;
        break;
    }
  });
}

const commandWell = document.querySelectorAll('.well.extract-results');
const buttonsWell = document.querySelectorAll('.well.new-command');
const form = document.querySelector('#chooseDatasetsForm');

addCmd.addEventListener('click', () => {
  addCmdContainer[0].classList.toggle('hide');
  leftPanelContent[1].style.backgroundColor = '#fffdfd';
  commandWell[0].classList.toggle('hide');
  buttonsWell[0].classList.toggle('hide');
});
commandWell[0].addEventListener('click', () => {
  form.classList.toggle('hide');
  commandWell[0].classList.toggle('border-radius-top');
});
