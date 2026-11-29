import '@testing-library/jest-dom';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { OverlayPanel } from './OverlayPanel';

describe('OverlayPanel', () => {
    test('dismisses on the first outside click after interacting with its content', async () => {
        const overlayPanelRef = React.createRef();
        const onShow = jest.fn();
        const { container } = render(
            <>
                <button>Target</button>
                <OverlayPanel ref={overlayPanelRef} onShow={onShow}>
                    <button>Panel action</button>
                </OverlayPanel>
                <button>Outside</button>
            </>
        );

        const target = container.querySelector('button');

        act(() => {
            overlayPanelRef.current.show({ currentTarget: target });
        });

        await waitFor(() => expect(onShow).toHaveBeenCalledTimes(1));
        await act(async () => {
            await new Promise((resolve) => setTimeout(resolve, 0));
        });

        const panelAction = document.querySelector('.p-overlaypanel-content button');

        expect(panelAction).not.toBeNull();
        fireEvent.mouseDown(panelAction);
        fireEvent.click(panelAction);
        fireEvent.click(screen.getByRole('button', { name: 'Outside' }));

        expect(overlayPanelRef.current.isVisible()).toBe(false);
    });
});
