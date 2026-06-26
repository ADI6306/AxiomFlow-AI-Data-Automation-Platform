export default function Footer() {
  return (
    <footer id="footer" aria-label="Footer" className="border-t border-slate-200 bg-white/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-slate-600 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-semibold text-slate-900">AxiomFlow</p>
          <p className="mt-1 text-slate-700">AI data automation for modern operations teams.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#features" className="text-slate-700 transition-colors duration-150 ease-out hover:text-slate-900">Features</a>
          <a href="#pricing" className="text-slate-700 transition-colors duration-150 ease-out hover:text-slate-900">Pricing</a>
          <a href="#testimonials" className="text-slate-700 transition-colors duration-150 ease-out hover:text-slate-900">Testimonials</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://x.com" aria-label="X social link" className="rounded-full border border-slate-200 p-2 transition-colors duration-150 ease-out hover:text-slate-900">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.3 22h-5.9l-4.6-6.1L7.4 22H4.3l7.3-8.4L.7 2h6.1l4.2 5.5L18.9 2Z" /></svg>
          </a>
          <a href="https://www.linkedin.com" aria-label="LinkedIn social link" className="rounded-full border border-slate-200 p-2 transition-colors duration-150 ease-out hover:text-slate-900">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.4a1.56 1.56 0 0 0 0 3.1ZM5.5 9.8h2.9V18H5.5V9.8Zm4.8 0h2.8v1.1h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.56 2 3.56 4.5V18H16.7v-7.2c0-1.7-.03-3.9-2.38-3.9-2.38 0-2.75 1.86-2.75 3.78V18H10.3V9.8Z" /></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
