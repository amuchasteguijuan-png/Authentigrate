export function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm bg-secondary px-4 py-3">
      <span
        className="h-2 w-2 animate-bounce-dot rounded-full bg-muted-foreground"
        style={{ animationDelay: "0s" }}
      />
      <span
        className="h-2 w-2 animate-bounce-dot rounded-full bg-muted-foreground"
        style={{ animationDelay: "0.2s" }}
      />
      <span
        className="h-2 w-2 animate-bounce-dot rounded-full bg-muted-foreground"
        style={{ animationDelay: "0.4s" }}
      />
    </div>
  );
}
