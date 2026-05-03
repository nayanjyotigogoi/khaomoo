import Link from 'next/link'
import { Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <span className="text-xl font-bold">
            KHAO<span className="text-primary">.MOO</span>
          </span>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Handpicked. Slow-crafted. Made with care. Homegrown meat pickles &amp; bold cloud kitchen from Northeast India.
          </p>

          <div className="mt-4 space-y-1.5">
            <a
              href="https://wa.me/916001498277"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4 font-semibold"
            >
              <Phone size={13} />
              Call / WhatsApp: 6001498277
            </a>
            <p className="text-xs text-muted-foreground">Pan India Shipping Available</p>
            <p className="text-xs text-muted-foreground">Prepaid Orders Only — No COD</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Shop
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/pickles" className="text-muted-foreground hover:text-primary transition-colors">
                All Pickles
              </Link>
            </li>
            <li>
              <Link href="/kitchen" className="text-muted-foreground hover:text-primary transition-colors">
                Cloud Kitchen
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Info
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/how-its-made" className="text-muted-foreground hover:text-primary transition-colors">
                How It&apos;s Made
              </Link>
            </li>
            <li>
              <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Shipping (NE)
          </p>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li className="flex justify-between gap-4">
              <span>0 – 500g</span>
              <span className="font-semibold text-foreground">₹80</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>500g – 1kg</span>
              <span className="font-semibold text-foreground">₹120</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>1kg – 1.5kg</span>
              <span className="font-semibold text-foreground">₹160</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>1.5kg – 2kg</span>
              <span className="font-semibold text-foreground">₹220</span>
            </li>
          </ul>
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
            Outside Assam: charges depend on distance + weight.
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>&copy; 2025 KHAO.MOO. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span>Made with care — Northeast India.</span>
            <a
              href="https://anvayasolution.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline underline-offset-4"
            >
              Designed by anvayasolution.com
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}