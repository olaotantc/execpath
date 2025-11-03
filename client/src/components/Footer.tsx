import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="w-full border-t py-12 px-4">
      <div className="container mx-auto max-w-[1440px]">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="text-lg font-bold text-primary">ExecPath</div>
            <p className="text-sm text-muted-foreground">
              Executive coaching and learning platform for ambitious leaders
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Product</h4>
            <ul className="space-y-2">
              <li><Link href="/features"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-features">Features</a></Link></li>
              <li><Link href="/pricing"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-pricing">Pricing</a></Link></li>
              <li><Link href="/integrations"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-integrations">Integrations</a></Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-about">About</a></Link></li>
              <li><Link href="/contact"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-contact">Contact</a></Link></li>
              <li><Link href="/careers"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-careers">Careers</a></Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-privacy">Privacy</a></Link></li>
              <li><Link href="/terms"><a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-terms">Terms</a></Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2024 ExecPath. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
