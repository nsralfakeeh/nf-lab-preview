
  const lab = document.querySelector('[data-lab]');
  const button = lab?.querySelector('button');
  const status = lab?.querySelector('[role=status]');
  if (lab && button && status) {
    function render(down) {
      lab.dataset.outage = String(down);
      button.textContent = (down ? button.dataset.reset : button.dataset.start) ?? '';
      status.textContent = (down ? status.dataset.down : status.dataset.up) ?? '';
    }
    render(false);
    button.hidden = false;
    button.addEventListener('click', () => render(lab.dataset.outage !== 'true'));
  }
