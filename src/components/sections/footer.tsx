import React from 'react';
import Link from 'next/link';
import { Twitter, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  async function subscribeAction(formData: FormData) {
    'use server';
    const email = formData.get('email');
    if (typeof email === 'string') {
      // Logic to handle subscription, e.g., add to a mailing list.
      console.log(`Subscribed with email: ${email}`);
    }
  }

  const linkGroups = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '/#features' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'Integrations', href: '/integrations' },
        { name: 'Security', href: '/security' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact', href: '/contact' },
        { name: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '/docs' },
        { name: 'API Reference', href: '/docs/api' },
        { name: 'Changelog', href: '/changelog' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms of Service', href: '/legal/terms' },
        { name: 'Privacy Policy', href: '/legal/privacy' },
        { name: 'Cookie Policy', href: '/legal/cookies' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', Icon: Twitter, href: 'https://twitter.com/metrixx' },
    { name: 'GitHub', Icon: Github, href: 'https://github.com/metrixx' },
    { name: 'LinkedIn', Icon: Linkedin, href: 'https://linkedin.com/company/metrixx' },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-4 xl:col-span-2">
            <Link href="/">
              <span className="text-xl font-bold text-foreground">metrixx</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              metrixx empowers saas, ai, and api-driven companies with real-time metering, dynamic pricing, entitlement management, and seamless stripe billing.
            </p>
            <form action={subscribeAction} className="mt-4 flex w-full max-w-sm items-center gap-2">
              <Input
                name="email"
                type="email"
                placeholder="Subscribe to updates"
                required
                className="h-9 border-input bg-background text-sm placeholder:text-muted-foreground focus-visible:ring-ring"
              />
              <Button type="submit" className="h-9 shrink-0" variant="outline">
                Subscribe
              </Button>
            </form>
          </div>
          {linkGroups.map((group) => (
            <div key={group.title}>
              <p className="font-semibold text-sm text-foreground">{group.title}</p>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-center text-sm text-muted-foreground sm:text-left">
            © {new Date().getFullYear()} metrixx, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ name, Icon, href }) => (
              <a
                key={name}
                href={href}
                aria-label={`Follow us on ${name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;