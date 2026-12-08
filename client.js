window.TrelloPowerUp.initialize({
  'board-buttons': function () {
    return [{
      text: 'Jobs table',
      callback: function (t) {
        return t.modal({ title: 'Jobs by number', url: t.signUrl('./table.html'), fullscreen: true });
      }
    }];
  }
}, APP);
