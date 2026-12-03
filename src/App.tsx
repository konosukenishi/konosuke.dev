import Avatar from "@/components/Avatar.tsx";

function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <div className="flex w-full max-w-lg flex-col items-center gap-6">
        <Avatar src="/avatar.png" />

        <h1 className="flex flex-col items-center gap-2 text-center">
          <span className="text-2xl font-semibold">Konosuke Nishi</span>
          <span lang="ja" className="text-muted-foreground text-sm font-normal">
            西 晃ノ輔
          </span>
        </h1>
      </div>
    </main>
  );
}

export default App;
