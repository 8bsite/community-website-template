// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:manifesto
  motionKit.scene('manifesto', () => {
    const section = document.getElementById('manifesto');
    const text = section.querySelector('.manifesto__text');
    const plain = getComputedStyle(section).color;
    let words = [], rest = [], bold = [], accent = plain;
    const lock = () => {
      words = [...text.querySelectorAll('.w')];
      words.forEach(word => { word.style.width = ''; word.style.fontWeight = ''; word.style.color = ''; });
      rest = words.map(word => parseFloat(getComputedStyle(word).fontWeight));
      const widths = words.map(word => word.getBoundingClientRect().width);
      words.forEach((word, i) => { word.style.width = widths[i] + 'px'; });
      bold = words.map(word => !!word.closest('b'));
      accent = bold.includes(true) ? getComputedStyle(words[bold.indexOf(true)]).color : plain;
    };
    const draw = () => {
      if (!words.length || !words[0].isConnected) { if (!text.querySelector('.w')) return; lock(); }
      const box = motionKit.box(text), start = box.y - innerHeight * .8, end = box.y + box.h - innerHeight * .45;
      const time = Math.min(1, Math.max(0, (scrollY - start) / (end - start))) * ((words.length - 1) * .14 + 1);
      words.forEach((word, i) => {
        const t = Math.min(1, Math.max(0, time - i * .14));
        word.style.fontWeight = 200 + (rest[i] - 200) * (1 - (1 - t) * (1 - t));
        if (bold[i]) word.style.color = `color-mix(in srgb, ${accent} ${Math.min(1, Math.max(0, (time - i * .14 - .3) / .8)) * 100}%, ${plain})`;
      });
    };
    motionKit.measure(() => { if (words.length) lock(); draw(); });
    motionKit.track(section, 'top 100%', 'bottom 0%', draw);
  });

  // scene-script:board
  motionKit.scene('board', () => {
    const grid = document.querySelector('#board .board__grid');
    const tiles = [...grid.querySelectorAll(':scope > .board__tile')];
    motionKit.measure(() => {
      const w = grid.clientWidth / 2, h = grid.clientHeight / 2;
      tiles.forEach(tile => motionKit.set(tile, { '--board-dx': `${w - (tile.offsetLeft + tile.offsetWidth / 2)}px`, '--board-dy': `${h - (tile.offsetTop + tile.offsetHeight / 2)}px` }));
    });
  });

  // scene-script:journal
  motionKit.scene('journal', () => {
    const section = document.getElementById('journal');
    const poster = section.querySelector('.journal__poster');
    const words = [...section.querySelectorAll('.journal__word')];
    const desk = matchMedia('(min-width: 900px)');
    motionKit.measure(() => words.forEach(word => motionKit.set(word, {
      '--journal-room': `${Math.max(0, (desk.matches ? poster.clientHeight - word.offsetHeight : poster.clientWidth - word.offsetWidth) / 2 - 18)}px`
    })));
  });
}
