const venues = {
  pub: {
    name: 'The Corner Hotel',
    order: 'Bistro · Table 6',
    items: [['Chicken parmi', 'No ham', 29], ['Pint of pale ale', '', 11]],
    orderCopy: 'Put a round of drinks and dinner on the same bill, even when different teams are making them.',
    destination: 'Grill · Table 6',
    handoff: 'The parmi goes to the grill with the change attached. The pint goes straight to the front bar.',
    otherStation: 'Pint of pale ale',
    stationName: 'front bar'
  },
  cafe: {
    name: 'Park Street Coffee',
    order: 'Takeaway · Jess',
    items: [['Ham & cheese toastie', 'Extra toasted', 12], ['Flat white', 'Oat milk', 5.5]],
    orderCopy: 'Take a name at the counter and keep milk choices and kitchen notes with the right items.',
    destination: 'Kitchen · Jess',
    handoff: 'The barista sees the oat flat white. The kitchen gets the toastie with the same name for pickup.',
    otherStation: 'Oat flat white',
    stationName: 'barista'
  },
  restaurant: {
    name: 'Olive Dining',
    order: 'Dining room · Table 8',
    items: [['Rigatoni', 'No parmesan', 32], ['Garden salad', 'Dressing on side', 14]],
    orderCopy: 'Add changes to each dish as you take the order. Keep everything together on the table bill.',
    destination: 'Pans · Table 8',
    handoff: 'Pasta goes to the pans station, salad to the larder. Each cook gets the table number and the changes they need.',
    otherStation: 'Garden salad',
    stationName: 'larder'
  },
  bar: {
    name: 'West End Bar',
    order: 'Terrace · Tab 4',
    items: [['Negroni', 'Large ice cube', 22], ['Marinated olives', '', 9]],
    orderCopy: 'Open a tab on the terrace. Add drinks and snacks as guests order through the night.',
    destination: 'Bar · Tab 4',
    handoff: 'Send the cocktail order to the bar while the kitchen takes care of snacks for the same tab.',
    otherStation: 'Marinated olives',
    stationName: 'kitchen',
    stage: 'Send it to the bar',
    icon: 'martini'
  },
  bottles: {
    name: 'Local Cellars',
    order: 'Bottle shop · Till 1',
    items: [['Shiraz', '750 mL', 26], ['Sparkling water', '1 L', 4]],
    orderCopy: 'Scan bottles at the counter and keep retail prices separate from what you charge at the bar.',
    stage: 'Take payment',
    icon: 'credit-card',
    handoff: 'The till sends the sale total straight to the Square reader, saving you from typing it in twice.'
  }
};

const selector = document.querySelector('#venue');
const steps = document.querySelectorAll('[data-stage]');
const screenBody = document.querySelector('#display');
const advance = document.querySelector('#advance');
const currency = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' });
let activeStage = 'order';
let difference = 0;

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
}

function row(label, value, note = '', isTotal = false) {
  return `<div class="${isTotal ? 'sum' : ''}">
    <dt>${label}${note ? `<small>${note}</small>` : ''}</dt>
    <dd>${value}</dd>
  </div>`;
}

// Each screen is a snapshot of a single example shift.
function renderStage(stage) {
  activeStage = stage;
  const venue = venues[selector.value];
  const isRetail = selector.value === 'bottles';
  const total = venue.items.reduce((sum, item) => sum + item[2], 0);
  const food = venue.items[0];
  steps.forEach(step => {
    const selected = step.dataset.stage === stage || (stage === 'closed' && step.dataset.stage === 'close');
    step.setAttribute('aria-pressed', String(selected));
  });
  let heading, lines, action, next;
  switch (stage) {
    case 'order':
      heading = venue.order;
      lines = venue.items.map(([item, note, price]) => row(item, currency.format(price), note)).join('');
      lines += row('Total', currency.format(total), '', true);
      action = isRetail ? 'Send to reader' : 'Send order';
      next = 'kitchen';
      break;
    case 'kitchen':
      if (isRetail) {
        heading = 'Payment received';
        lines = row('Card', 'Visa ···· 0324') + row('Reader', 'Counter') + row('Paid', currency.format(total), '', true);
      } else {
        heading = venue.destination;
        lines = row('1 × ' + food[0], '2 min', food[1]) + row('Sent to ' + venue.stationName, venue.otherStation, '', true);
      }
      action = 'View cash-up';
      next = 'close';
      break;
    case 'close': {
      heading = 'Cash-up';
      difference = 0;
      const amount = `<label class="count">$<input id="count" required aria-label="Counted in till in dollars" inputmode="decimal" maxlength="8" value="740.00"></label>`;
      lines = row('Opening float', '$200.00') + row('Cash sales', '$540.00') +
        row('Counted in till', amount) + row('Difference', '<output id="variance" for="count">$0.00</output>', '', true);
      action = 'Close shift';
      next = 'closed';
      break;
    }
    case 'closed':
      heading = icon('circle-check') + ' Shift closed';
      lines = row('Card', '$3,740.00', 'Matched to Square') +
        row('Cash sales', '$540.00', difference ? 'Till difference ' + currency.format(difference) : '') +
        row('Total sales', '$4,280.00', '', true);
      action = 'Start again';
      next = 'order';
      break;
  }
  document.querySelector('#clock').textContent = {
    order: '6:40 pm', kitchen: '6:42 pm', close: '10:41 pm', closed: '10:42 pm'
  }[stage];
  screenBody.innerHTML = `<h3 class="done">${heading}</h3><dl>${lines}</dl>`;
  advance.innerHTML = action + icon(next === 'order' ? 'rotate-ccw' : 'arrow-right');
  advance.disabled = false;
  advance.dataset.next = next;
}

screenBody.addEventListener('input', event => {
  const count = event.target.value.trim();
  const valid = /^\d{1,5}(\.\d{0,2})?$/.test(count);
  difference = (Math.round(Number(count) * 100) - 74000) / 100;
  document.querySelector('#variance').textContent = valid ? currency.format(difference) : 'Check amount';
  event.target.setAttribute('aria-invalid', String(!valid));
  advance.disabled = !valid;
});

function chooseVenue(key, stage = 'order') {
  selector.value = key;
  const venue = venues[key];
  document.querySelector('#venue-name').textContent = venue.name;
  document.querySelector('#order-copy').textContent = venue.orderCopy;
  steps[1].querySelector('.step-title').innerHTML = icon(venue.icon || 'cooking-pot') + (venue.stage || 'Send it to the kitchen');
  document.querySelector('#kitchen-copy').textContent = venue.handoff;
  renderStage(stage);
}

document.querySelectorAll('.venue-row a').forEach(link => {
  document.querySelector('#venue-options').append(link.cloneNode(true));
});
document.querySelectorAll('[data-venue]').forEach(link => {
  link.addEventListener('click', () => chooseVenue(link.dataset.venue));
});
document.querySelectorAll('[data-product]').forEach(link => {
  link.addEventListener('click', () => chooseVenue('pub', link.dataset.product));
});
steps.forEach(step => step.addEventListener('click', () => renderStage(step.dataset.stage)));
selector.addEventListener('change', () => chooseVenue(selector.value, activeStage === 'closed' ? 'close' : activeStage));
advance.addEventListener('click', () => renderStage(advance.dataset.next));
chooseVenue('pub');

const nav = document.querySelector('#main-nav');
const toggle = document.querySelector('#toggle-nav');
const menus = nav.querySelectorAll('details');
function setNav(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('use').setAttribute('href', open ? '#x' : '#menu');
  nav.classList.toggle('expanded', open);
  if (!open) menus.forEach(menu => menu.open = false);
}

toggle.addEventListener('click', () => setNav(!nav.classList.contains('expanded')));
menus.forEach(menu => {
  menu.addEventListener('toggle', () => {
    if (menu.open) menus.forEach(other => { if (menu !== other) other.open = false; });
  });
});
document.addEventListener('click', event => {
  if (event.target.closest('a') || !event.target.closest('#main-nav, #toggle-nav')) setNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const summary = nav.querySelector('details[open] summary');
  if (nav.classList.contains('expanded')) toggle.focus();
  else summary?.focus();
  setNav(false);
});

const dialog = document.querySelector('#early');
const form = document.querySelector('#signup');
const thanks = document.querySelector('#thanks');
document.querySelectorAll('.access').forEach(button => {
  button.addEventListener('click', () => dialog.showModal());
});
dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
thanks.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  form.reset();
  form.hidden = false;
  thanks.hidden = true;
  document.querySelector('#dialog-title').textContent = 'Get early access';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  form.hidden = true;
  thanks.hidden = false;
  document.querySelector('#dialog-title').textContent = 'Thanks for trying it';
  thanks.querySelector('button').focus();
});
