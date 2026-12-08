window.TrelloPowerUp.initialize({
  'board-buttons': function () {
    return [{
      icon: {
        dark: new URL('icon-white.svg', window.location.href).href,   // dark backgrounds
        light: new URL('icon-black.svg', window.location.href).href   // light backgrounds
      },
      text: 'Jobs table',
      callback: function (t) {
        return t.modal({ title: 'Jobs by number', url: t.signUrl('./table.html'), fullscreen: true });
      }
    }];
  }
}, APP);
