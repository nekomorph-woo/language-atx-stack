'use babel';

import { CompositeDisposable } from 'atom';

export const supportedLanguages = Object.freeze([
  'Java',
  'Kotlin',
  'Python',
  'JavaScript',
  'TypeScript',
  'CSS',
  'HTML',
  'Rust',
  'Dart'
]);

export default {
  subscriptions: null,

  activate() {
    this.subscriptions = new CompositeDisposable();

    this.subscriptions.add(atom.commands.add('atom-workspace', {
      'language-atx-stack:show-supported-languages': () => this.showSupportedLanguages()
    }));
  },

  deactivate() {
    if (this.subscriptions) {
      this.subscriptions.dispose();
      this.subscriptions = null;
    }
  },

  serialize() {
    return {};
  },

  showSupportedLanguages() {
    atom.notifications.addInfo('language-atx-stack', {
      detail: `Planned syntax highlighting stack: ${supportedLanguages.join(', ')}.`
    });
  }
};
