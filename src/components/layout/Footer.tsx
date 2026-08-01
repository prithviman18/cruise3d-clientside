export default function Footer() {
  const footerLinks = ['Privacy', 'Terms', 'Shipping', 'Sustainability']

  return (
    <footer className="bg-surface-container-highest text-on-surface-variant">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2 text-center md:text-left">
          <div className="text-lg font-semibold text-on-surface">Cruise3D</div>
          <p className="text-sm text-on-surface-variant">PRECISION ENGINEERED.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-on-surface-variant">
          {footerLinks.map((link) => (
            <a key={link} href="#" className="transition hover:text-primary">
              {link}
            </a>
          ))}
        </div>

        <div className="text-sm text-on-surface-variant text-center md:text-right">© 2024 Cruise3D. PRECISION ENGINEERED.</div>
      </div>
    </footer>
  )
}
