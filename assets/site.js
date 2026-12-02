const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

if (menuButton && navigation) {
  const narrowScreen = matchMedia('(max-width: 760px)');
  const setMenu = open => {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.hidden = narrowScreen.matches && !open;
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  document.querySelector('.mast').addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
  narrowScreen.addEventListener('change', () => setMenu(false));
  menuButton.hidden = false;
  setMenu(false);
}
