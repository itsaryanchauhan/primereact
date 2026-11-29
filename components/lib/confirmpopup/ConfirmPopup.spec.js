import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ConfirmPopup } from './ConfirmPopup';

describe('ConfirmPopup', () => {
    test('dismisses on the first outside click after interacting with its content', async () => {
        const onHide = jest.fn();
        const onShow = jest.fn();
        const target = document.createElement('button');

        target.textContent = 'Target';
        document.body.appendChild(target);

        const popupProps = {
            target,
            content: <button>Popup action</button>,
            onShow,
            onHide,
            defaultFocus: null
        };
        const { rerender } = render(
            <>
                <ConfirmPopup {...popupProps} visible={false} />
                <button>Outside</button>
            </>
        );

        rerender(
            <>
                <ConfirmPopup {...popupProps} visible />
                <button>Outside</button>
            </>
        );

        await waitFor(() => expect(onShow).toHaveBeenCalledTimes(1));

        fireEvent.click(document.querySelector('.p-confirm-popup button'));
        fireEvent.click(screen.getByRole('button', { name: 'Outside' }));

        target.remove();
        expect(onHide).toHaveBeenCalledWith('hide');
    });
});
