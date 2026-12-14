import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <Card className="w-full p-8 sm:p-12">
        <span className="inline-block rounded-full border-2 border-black bg-orange-500 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
          404 • ROUTE NOT FOUND
        </span>
        <h1 className="mt-5 text-4xl font-black uppercase tracking-tight text-[#1A1A1A] sm:text-5xl">
          PAGE NOT FOUND
        </h1>
        <p className="mx-auto mt-3 max-w-md font-mono text-sm text-zinc-600">
          dsc@cmrit:~$ error: the requested route does not exist in this
          repository.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" variant="primary" size="lg">
            Back to Home
          </Button>
        </div>
      </Card>
    </section>
  );
}
