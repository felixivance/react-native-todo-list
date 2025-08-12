import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Task from '../components/Task'; // adjust the path

describe('Task component', () => {
  const mockCompleteTask = jest.fn();

  const baseTask = {
    id: 1,
    text: 'Buy milk',
    completed: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders task text', () => {
    const { getByText } = render(
      <Task task={baseTask} completeTask={mockCompleteTask} />
    );
    expect(getByText('Buy milk')).toBeTruthy();
  });

  it('shows no checkmark when not completed', () => {
    const { queryByText } = render(
      <Task task={baseTask} completeTask={mockCompleteTask} />
    );
    expect(queryByText('✓')).toBeNull();
  });

  it('shows checkmark when completed', () => {
    const completedTask = { ...baseTask, completed: true };
    const { getByText } = render(
      <Task task={completedTask} completeTask={mockCompleteTask} />
    );
    expect(getByText('✓')).toBeTruthy();
  });

  it('calls completeTask with correct id when pressed', () => {
    const { getByText } = render(
      <Task task={baseTask} completeTask={mockCompleteTask} />
    );
    fireEvent.press(getByText('Buy milk'));
    expect(mockCompleteTask).toHaveBeenCalledTimes(1);
    expect(mockCompleteTask).toHaveBeenCalledWith(1);
  });

  it('applies completedText style when task is completed', () => {
    const completedTask = { ...baseTask, completed: true };
    const { getByText } = render(
      <Task task={completedTask} completeTask={mockCompleteTask} />
    );

    const textElement = getByText('Buy milk');
    const style = Array.isArray(textElement.props.style)
      ? textElement.props.style.flat()
      : [textElement.props.style];

    // Find completedText style inside styles array
    const hasCompletedTextStyle = style.some(
      (s: { textDecorationLine: string }) =>
        s && s.textDecorationLine === 'line-through'
    );
    expect(hasCompletedTextStyle).toBe(true);
  });
});
