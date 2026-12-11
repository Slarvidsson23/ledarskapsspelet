import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";

// Registrets läge sparas för fliken. Varje test börjar med ett tomt register.
afterEach(() => {
  sessionStorage.clear();
});
