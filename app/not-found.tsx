import TransitionLink from "@/components/TransitionLink";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="text-5xl md:text-7xl">
        Page not found<span className="text-accent">.</span>
      </h1>
      <TransitionLink href="/" className="btn-light mt-10">
        Back to home
      </TransitionLink>
    </div>
  );
}
