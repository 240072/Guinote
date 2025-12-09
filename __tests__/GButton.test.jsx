import { render, fireEvent } from '@testing-library/react-native';
import GButton from '../components/GButton';
import { useFonts } from 'expo-font';

test('muestra el Button con el label correcto', () => {
    const mockOnGButton = jest.fn();
    const { getByText } = render(<GButton label="Juega" onPress={mockOnGButton} />);
    fireEvent.press(getByText('Juega'));
    expect(mockOnGButton).toHaveBeenCalledWith('Juega');

});
