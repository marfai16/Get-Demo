import { createElement } from 'lwc';
import CreateAccount from 'c/createAccount';

describe('c-create-account', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('renders a lightning-record-edit-form', () => {
        const element = createElement('c-create-account', { is: CreateAccount });
        document.body.appendChild(element);

        const form = element.shadowRoot.querySelector('lightning-record-edit-form');
        expect(form).not.toBeNull();
    });
});
