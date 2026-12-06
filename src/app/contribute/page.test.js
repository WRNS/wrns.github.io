import { act, render, screen } from "@testing-library/react";

import Home from "../page";
import Contribute from "./page";

describe.each([
  ["homepage", Home],
  ["contribute page", Contribute],
])("ROC the Day results on the %s", (_, Page) => {
  beforeEach(() => {
    jest.useFakeTimers();
    sessionStorage.clear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("thanks supporters with the exact total and donation count through December", () => {
    jest.setSystemTime(new Date(2026, 11, 31, 23, 59));
    render(<Page />);

    expect(screen.getAllByText(/thank you for helping WRNS ROC the Day/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\$1,093\.20 from 34 donations/).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Donate to WRNS on December 1/i)).not.toBeInTheDocument();
  });

  it("removes the results on January 1", () => {
    jest.setSystemTime(new Date(2027, 0, 1));
    render(<Page />);

    expect(screen.queryByText(/thank you for helping WRNS ROC the Day/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\$1,093\.20 from 34 donations/)).not.toBeInTheDocument();
  });
});

it("removes the contribute section when an open page crosses into January and keeps general donations", () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2026, 11, 31, 23, 59));
  const { container } = render(<Contribute />);

  expect(container.querySelector("#roc-the-day")).toBeInTheDocument();
  act(() => jest.advanceTimersByTime(60_000));
  expect(container.querySelector("#roc-the-day")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Donate" })).toBeInTheDocument();
  jest.useRealTimers();
});
