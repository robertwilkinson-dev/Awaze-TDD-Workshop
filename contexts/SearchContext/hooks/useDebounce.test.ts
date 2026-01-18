import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '@/contexts/SearchContext/hooks/useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('should return final value', async () => {
    const result = renderHook(() => useDebounce('pikachu', 500));

    expect(result.result.current).toBe('pikachu');
  })

  it('should debounce the value', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: '', delay: 500 } }
    );

    rerender({ value: 'pikachu', delay: 500 });

    expect(result.current).toBe('');

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(result.current).toBe('');
    expect(result.current).not.toBe('pi');

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(result.current).toBe('pikachu');
  })

  // this test is a bit complex and has multiple expects, read over it a few times, and
  // it should become clear what is happening, however, in summary we're using a jest timer
  // to go right up to the edge of the debounce value, then making sure the value didn't change
  // only when 500ms has passed with no changes should the final value be returned
  it('resets the timer when the value changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: '', delay: 500 } }
    );

    rerender({ value: 'p', delay: 500 });

    // advance the timer to just before the final value should be returned
    act(() => {
      jest.advanceTimersByTime(499);
    })

    // since the timer was pushed forward by 499ms it should still be empty
    expect(result.current).toBe('');

    // user continues typing
    rerender({ value: 'pi', delay: 500 });

    // advance the timer to 500ms total; however, the timer should now be reset since a change was made at 499ms
    act(() => {
      jest.advanceTimersByTime(1);
    })

    // verify that the value has not changed yet
    expect(result.current).toBe('');

    // user continues typing
    rerender({ value: 'pik', delay: 500 });

    // this time advance the timer by 500ms (total 1s) we can expect the final value to be returned
    act(() => {
      jest.advanceTimersByTime(500);
    })

    // verify that the value has changed
    expect(result.current).toBe('pik');
  })
});