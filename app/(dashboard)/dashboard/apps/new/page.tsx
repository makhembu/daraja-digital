import { AppForm } from "../app-form";

export default function NewAppPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">New App</h1>
        <p className="text-muted-foreground">
          Add a new software product to your marketplace.
        </p>
      </div>
      <AppForm />
    </div>
  );
}
