// __tests__/App.test.tsx
import React from 'react';
import { Keyboard } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import App from '../App'; // adjust path if your App.tsx is elsewhere

// Mock the Task component so tests only exercise App's logic.
// Path is relative to the test file; adjust if your folder structure differs.
jest.mock('../components/Task', () => {
  const React = require('react');
  const { TouchableOpacity, Text } = require('react-native');
  return ({ task, completeTask }: any) => (
    <TouchableOpacity onPress={() => completeTask(task.id)}>
      <Text>{task.text}</Text>
    </TouchableOpacity>
  );
});

describe('App (integration-ish)', () => {
  beforeEach(() => jest.clearAllMocks());

  it('shows empty state on mount', () => {
    const { getByText } = render(<App />);
    expect(getByText("Today's Tasks (0/0)")).toBeTruthy();
    expect(getByText('No Tasks Yet!')).toBeTruthy();
  });

  it('adds a task when user types and presses add', async () => {
    const dismissSpy = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => {});
    const { getByPlaceholderText, getByText, findByText } = render(<App />);

    const input = getByPlaceholderText('write a task'); // or getByTestId('task-input')
    fireEvent.changeText(input, 'Buy milk');

    fireEvent.press(getByText('+')); // or getByTestId('add-button')

    // wait for the task text to appear in the tree
    expect(await findByText('Buy milk')).toBeTruthy();
    expect(getByText("Today's Tasks (1/1)")).toBeTruthy();
    expect(dismissSpy).toHaveBeenCalled();

    dismissSpy.mockRestore();
  });

  it('marks task completed when mocked Task pressed and updates header', async () => {
    const { getByPlaceholderText, getByText, findByText } = render(<App />);

    fireEvent.changeText(getByPlaceholderText('write a task'), 'Do laundry');
    fireEvent.press(getByText('+'));

    const taskNode = await findByText('Do laundry');
    fireEvent.press(taskNode); // our mocked Task calls the passed completeTask

    // header should update: activeTasks 0 / total 1
    await waitFor(() => {
      expect(getByText("Today's Tasks (0/1)")).toBeTruthy();
      expect(getByText('Completed')).toBeTruthy();
    });
  });
});
