import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateAccount extends LightningElement {
    handleSuccess(event) {
        const recordId = event.detail.id;
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: `Account created (Id: ${recordId})`,
                variant: 'success'
            })
        );

        // reset the form fields after successful create
        const form = this.template.querySelector('lightning-record-edit-form');
        if (form) {
            form.reset();
        }
    }
}
