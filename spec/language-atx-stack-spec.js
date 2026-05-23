'use babel';

import LanguageAtxStack from '../lib/language-atx-stack';

describe('LanguageAtxStack', () => {
  let workspaceElement, activationPromise;

  beforeEach(() => {
    workspaceElement = atom.views.getView(atom.workspace);
    activationPromise = atom.packages.activatePackage('language-atx-stack');
  });

  describe('when the language-atx-stack:show-supported-languages event is triggered', () => {
    it('activates the package and registers the command', () => {
      atom.commands.dispatch(workspaceElement, 'language-atx-stack:show-supported-languages');

      waitsForPromise(() => {
        return activationPromise;
      });

      runs(() => {
        expect(LanguageAtxStack.subscriptions).toBeTruthy();
      });
    });
  });
});
