const tabList = document.querySelector('.project-tabs');
const tabs = [...tabList.querySelectorAll('[role="tab"]')];
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

function selectTab(selected) {
  tabs.forEach((tab, index) => {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });
}

function linkedTab() {
  const panelId = window.location.hash.slice(1);
  return tabs.find((tab) => tab.getAttribute('aria-controls') === panelId);
}

panels.forEach((panel, index) => {
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tabs[index].id);
  panel.tabIndex = 0;
  panel.querySelector('.project-category-title').classList.add('sr-only');
  tabs[index].addEventListener('click', () => selectTab(tabs[index]));
});

tabList.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;

  let next;
  switch (event.key) {
    case 'ArrowRight':
      next = (index + 1) % tabs.length;
      break;
    case 'ArrowLeft':
      next = (index - 1 + tabs.length) % tabs.length;
      break;
    case 'Home':
      next = 0;
      break;
    case 'End':
      next = tabs.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  selectTab(tabs[next]);
  tabs[next].focus();
});

selectTab(linkedTab() ?? tabs[0]);
tabList.hidden = false;

window.addEventListener('hashchange', () => {
  const tab = linkedTab();
  if (tab) selectTab(tab);
});
