import React from 'react';
import { Globe, Facebook, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/help" className="text-muted-foreground hover:text-foreground transition-colors">Help Center</Link></li>
              <li><Link to="/aircover" className="text-muted-foreground hover:text-foreground transition-colors">AirCover</Link></li>
              <li><Link to="/anti-discrimination" className="text-muted-foreground hover:text-foreground transition-colors">Anti-discrimination</Link></li>
              <li><Link to="/disability-support" className="text-muted-foreground hover:text-foreground transition-colors">Disability support</Link></li>
              <li><Link to="/cancellation-options" className="text-muted-foreground hover:text-foreground transition-colors">Cancellation options</Link></li>
              <li><Link to="/report-concern" className="text-muted-foreground hover:text-foreground transition-colors">Report neighborhood concern</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Community</h3>
            <ul className="space-y-3">
              <li><Link to="/disaster-relief" className="text-muted-foreground hover:text-foreground transition-colors">Disaster relief</Link></li>
              <li><Link to="/combating-discrimination" className="text-muted-foreground hover:text-foreground transition-colors">Combating discrimination</Link></li>
              <li><Link to="/afghan-refugees" className="text-muted-foreground hover:text-foreground transition-colors">Support Afghan refugees</Link></li>
              <li><Link to="/celebrating-black-history" className="text-muted-foreground hover:text-foreground transition-colors">Celebrating Black History Month</Link></li>
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Hosting</h3>
            <ul className="space-y-3">
              <li><Link to="/airbnb-your-home" className="text-muted-foreground hover:text-foreground transition-colors">Airbnb your home</Link></li>
              <li><Link to="/aircover-for-hosts" className="text-muted-foreground hover:text-foreground transition-colors">AirCover for Hosts</Link></li>
              <li><Link to="/hosting-resources" className="text-muted-foreground hover:text-foreground transition-colors">Hosting resources</Link></li>
              <li><Link to="/community-forum" className="text-muted-foreground hover:text-foreground transition-colors">Community forum</Link></li>
              <li><Link to="/hosting-responsibly" className="text-muted-foreground hover:text-foreground transition-colors">Hosting responsibly</Link></li>
              <li><Link to="/airbnb-friendly" className="text-muted-foreground hover:text-foreground transition-colors">Airbnb-friendly apartments</Link></li>
              <li><Link to="/join-study" className="text-muted-foreground hover:text-foreground transition-colors">Join a free Hosting class</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Airbnb</h3>
            <ul className="space-y-3">
              <li><Link to="/newsroom" className="text-muted-foreground hover:text-foreground transition-colors">Newsroom</Link></li>
              <li><Link to="/new-features" className="text-muted-foreground hover:text-foreground transition-colors">New features</Link></li>
              <li><Link to="/careers" className="text-muted-foreground hover:text-foreground transition-colors">Careers</Link></li>
              <li><Link to="/investors" className="text-muted-foreground hover:text-foreground transition-colors">Investors</Link></li>
              <li><Link to="/gift-cards" className="text-muted-foreground hover:text-foreground transition-colors">Gift cards</Link></li>
              <li><Link to="/emergency-stays" className="text-muted-foreground hover:text-foreground transition-colors">Airbnb.org emergency stays</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <p className="text-muted-foreground text-sm">
              © 2024 Airbnb, Inc. · Privacy · Terms · Sitemap · Company details
            </p>
          </div>

          <div className="flex items-center space-x-4">
            {/* Language & Currency */}
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <Select defaultValue="english">
                <SelectTrigger className="w-32 border-0 p-0 h-auto">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English (US)</SelectItem>
                  <SelectItem value="spanish">Español</SelectItem>
                  <SelectItem value="french">Français</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Select defaultValue="usd">
              <SelectTrigger className="w-20 border-0 p-0 h-auto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">$ USD</SelectItem>
                <SelectItem value="eur">€ EUR</SelectItem>
                <SelectItem value="gbp">£ GBP</SelectItem>
              </SelectContent>
            </Select>

            {/* Social Media */}
            <div className="flex items-center space-x-3 ml-4">
              <Link to="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-4 w-4" />
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;