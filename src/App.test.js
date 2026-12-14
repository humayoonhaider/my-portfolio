import { render, screen } from "@testing-library/react";
import App from "./App";

// Three.js background needs WebGL; stub it out in jsdom.
jest.mock("./Components/ThreeBackground", () => () => null);

test("renders client-focused hero, services, and contact offer", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /replace spreadsheets/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /book a free project discussion/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /management system \/ admin dashboard/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /business website \+ booking/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /custom mern web app/i })
  ).toBeInTheDocument();
  expect(screen.queryByText(/currently learning/i)).not.toBeInTheDocument();
});
