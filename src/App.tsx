import { ArraysPage } from "./features/arrays/ArraysPage";

export function App() {
  return (
    <main className="h-screen w-screen bg-background text-foreground">
      <h1 className="text-2xl">Algorithm Visualiser</h1>
      <ArraysPage />
      <p>TODO: Add sorting algorithms</p>
    </main>
  );
}
