import { act, create } from 'react-test-renderer';
import SelectSearch from '../src/SelectSearch';
import { fontStacks } from './data';

test('arrow keys can reach and select the last option across groups', () => {
    const onChange = jest.fn();
    let select;

    act(() => {
        select = create(
            <SelectSearch options={fontStacks} onChange={onChange} />,
        );
    });

    const input = select.root.findByType('input');
    const buttons = select.root.findAllByType('button');

    for (const button of buttons) {
        act(() =>
            input.props.onKeyDown({ key: 'ArrowDown', preventDefault() {} }),
        );
        expect(button.props.className).toContain('is-highlighted');
    }

    act(() => input.props.onKeyUp({ key: 'Enter', preventDefault() {} }));
    expect(onChange).toHaveBeenCalledWith(
        'VT323',
        expect.objectContaining({ value: 'VT323' }),
    );
    act(() => select.unmount());
});
