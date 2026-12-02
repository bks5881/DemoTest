import { fireEvent, render, screen } from '@testing-library/react-native';

import { TextField } from './TextField';

describe('TextField', () => {
  it('is found by its label and reports typed text', async () => {
    const onChangeText = jest.fn();
    await render(<TextField label="Trip name" value="" onChangeText={onChangeText} />);
    await fireEvent.changeText(screen.getByLabelText('Trip name'), 'Lisbon');
    expect(onChangeText).toHaveBeenCalledWith('Lisbon');
  });

  it('shows the current value', async () => {
    await render(<TextField label="Trip name" value="Porto" onChangeText={jest.fn()} />);
    expect(screen.getByLabelText('Trip name')).toHaveDisplayValue('Porto');
  });

  it('announces an error', async () => {
    await render(
      <TextField
        label="Trip name"
        value=""
        onChangeText={jest.fn()}
        error="Give the trip a name"
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Give the trip a name');
  });

  it('shows no error by default', async () => {
    await render(<TextField label="Trip name" value="" onChangeText={jest.fn()} />);
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
