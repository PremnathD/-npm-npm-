'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeftRight, FileText, Shield, Users, Truck, RotateCcw, 
  AlertTriangle, Heart, MessageSquare, Cookie, HelpCircle, 
  ChevronLeft, Scale, Lock, UserCheck, Package, Ban,
  Mail, MapPin, Clock, CheckCircle, XCircle, AlertCircle
} from 'lucide-react';
import Link from 'next/link';

const lastUpdated = "December 26, 2024";
const grievanceEmail = "grievance@swapkaro.in";
const grievanceLocation = "Mumbai, India";

export default function LegalPage() {
  const [activeTab, setActiveTab] = useState('terms');

  const sections = [
    { id: 'terms', label: 'Terms of Service', icon: FileText },
    { id: 'privacy', label: 'Privacy Policy', icon: Lock },
    { id: 'community', label: 'Community Guidelines', icon: Users },
    { id: 'shipping', label: 'Shipping & Delivery', icon: Truck },
    { id: 'cancellation', label: 'Cancellation & Refund', icon: RotateCcw },
    { id: 'disclaimer', label: 'Disclaimer', icon: AlertTriangle },
    { id: 'safety', label: 'Trust & Safety', icon: Shield },
    { id: 'grievance', label: 'Grievance Redressal', icon: MessageSquare },
    { id: 'cookies', label: 'Cookie Policy', icon: Cookie },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <ArrowLeftRight className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
                SwapKaro
              </span>
            </Link>
            <Link href="/">
              <Button variant="outline">
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white">
              <Scale className="h-4 w-4 mr-2" />
              Legal & Policies
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Legal Information</h1>
            <p className="text-muted-foreground">
              Everything you need to know about using SwapKaro safely and legally
            </p>
          </div>

          <div className="grid lg:grid-cols-[280px_1fr] gap-8">
            {/* Sidebar Navigation */}
            <Card className="h-fit lg:sticky lg:top-24">
              <CardContent className="p-4">
                <nav className="space-y-1">
                  {sections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveTab(section.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                          activeTab === section.id
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <Icon className="h-5 w-5 flex-shrink-0" />
                        <span className="text-sm font-medium">{section.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>

            {/* Content Area */}
            <Card>
              <CardContent className="p-6 md:p-8">
                {activeTab === 'terms' && <TermsOfService />}
                {activeTab === 'privacy' && <PrivacyPolicy />}
                {activeTab === 'community' && <CommunityGuidelines />}
                {activeTab === 'shipping' && <ShippingPolicy />}
                {activeTab === 'cancellation' && <CancellationPolicy />}
                {activeTab === 'disclaimer' && <Disclaimer />}
                {activeTab === 'safety' && <TrustSafety />}
                {activeTab === 'grievance' && <GrievancePolicy />}
                {activeTab === 'cookies' && <CookiePolicy />}
                {activeTab === 'faq' && <FAQ />}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted">© 2024 SwapKaro. Made with ❤️ in India</p>
        </div>
      </footer>
    </div>
  );
}

// Section Header Component
function SectionHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-sm text-muted-foreground">Last Updated: {lastUpdated}</p>
        </div>
      </div>
      {subtitle && <p className="text-muted-foreground mt-4">{subtitle}</p>}
    </div>
  );
}

// Terms of Service
function TermsOfService() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={FileText} 
        title="Terms of Service" 
        subtitle='Welcome to SwapKaro – India&apos;s Peer-to-Peer Swap Marketplace ("Platform"). By using SwapKaro, you agree to these Terms of Service ("Terms"), which comply with Indian laws including the Digital Personal Data Protection Act 2023, IT Act 2000, Intermediary Guidelines 2021, and Consumer Protection E-Commerce Rules 2020.'
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
        <p className="text-amber-800 text-sm flex items-start gap-2">
          <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          If you do not agree to these terms, please do not use the Platform.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-muted/50 rounded-xl p-4">
          <p className="font-medium mb-2">Definitions:</p>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li><strong>"User", "You"</strong> – anyone using SwapKaro</li>
            <li><strong>"We", "Us", "SwapKaro"</strong> – the platform operator</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">1</span>
            Nature of Service
          </h3>
          <p className="text-muted-foreground mb-4">SwapKaro is an online intermediary platform that allows users to:</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> List items
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Browse items
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Communicate
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Propose swaps
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Exchange items directly
            </div>
          </div>
          <p className="text-muted-foreground mb-2">SwapKaro does NOT:</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <XCircle className="h-4 w-4 text-red-500" /> Own items
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <XCircle className="h-4 w-4 text-red-500" /> Verify ownership
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <XCircle className="h-4 w-4 text-red-500" /> Guarantee quality
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <XCircle className="h-4 w-4 text-red-500" /> Participate in transactions
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-4 italic">We operate only as a neutral digital intermediary under Indian law.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">2</span>
            Eligibility
          </h3>
          <p className="text-muted-foreground mb-3">You confirm that you:</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Are 18+ years of age
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Are legally competent under Indian law
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Use accurate details
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Follow all applicable laws
            </li>
          </ul>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">3</span>
            Account Responsibilities
          </h3>
          <p className="text-muted-foreground mb-3">You agree to:</p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Provide correct information
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Keep your password secure
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Not impersonate others
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Not create fake accounts
            </li>
          </ul>
          <p className="text-sm bg-blue-50 text-blue-800 p-3 rounded-lg">
            You are responsible for all account activity.
          </p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">4</span>
            Item Listings & Prohibited Content
          </h3>
          <p className="text-muted-foreground mb-3">Items must be:</p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Legally owned
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Lawful to exchange
            </li>
            <li className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" /> Accurately described
            </li>
          </ul>
          
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mt-4">
            <p className="font-semibold text-red-800 mb-3 flex items-center gap-2">
              <Ban className="h-5 w-5" /> Strictly Prohibited Items (under Indian law):
            </p>
            <div className="grid md:grid-cols-2 gap-2 text-sm text-red-700">
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Illegal goods</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Weapons & explosives</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Narcotics / prescription drugs</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Counterfeit or stolen goods</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Adult or obscene content</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Wildlife / protected species</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Currency or securities</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Hacking & surveillance devices</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Government property</div>
              <div className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Hazardous materials</div>
            </div>
            <p className="text-sm text-red-600 mt-3 italic">SwapKaro may remove content without notice.</p>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">5</span>
            Transactions & Liability
          </h3>
          <p className="text-muted-foreground mb-3">All exchanges happen directly between users. Users are responsible for:</p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Negotiation</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Inspection</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Shipping</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Disputes</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Payments (if any)</li>
          </ul>
          <div className="bg-gray-100 rounded-xl p-4">
            <p className="font-medium mb-2">SwapKaro:</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Does not mediate disputes</li>
              <li>• Does not guarantee item quality</li>
              <li>• Does not insure delivery</li>
              <li>• Is not liable for losses</li>
            </ul>
            <p className="text-sm mt-3 font-medium">Maximum legal liability: ₹0 (to the extent permitted by law).</p>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">6</span>
            Behaviour Rules
          </h3>
          <p className="text-muted-foreground mb-3">Users must NOT:</p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-center gap-2 text-sm text-red-600"><XCircle className="h-4 w-4" /> Commit fraud or scams</li>
            <li className="flex items-center gap-2 text-sm text-red-600"><XCircle className="h-4 w-4" /> Harass or abuse others</li>
            <li className="flex items-center gap-2 text-sm text-red-600"><XCircle className="h-4 w-4" /> Use hate speech</li>
            <li className="flex items-center gap-2 text-sm text-red-600"><XCircle className="h-4 w-4" /> Spam</li>
            <li className="flex items-center gap-2 text-sm text-red-600"><XCircle className="h-4 w-4" /> Upload illegal content</li>
            <li className="flex items-center gap-2 text-sm text-red-600"><XCircle className="h-4 w-4" /> Impersonate others</li>
          </ul>
          <p className="text-sm text-muted-foreground">Violations may result in: warnings, suspension, permanent ban, or reporting to authorities.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">7</span>
            Government Compliance & Takedown Policy
          </h3>
          <p className="text-muted-foreground">Under Indian law, SwapKaro may:</p>
          <ul className="space-y-2 mt-3">
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Remove content</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Suspend accounts</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Cooperate with authorities</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Share information if legally required</li>
          </ul>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">8</span>
            Data & Privacy
          </h3>
          <p className="text-muted-foreground">We comply with the Digital Personal Data Protection Act 2023. See our Privacy Policy for details.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">9</span>
            Termination
          </h3>
          <p className="text-muted-foreground mb-3">SwapKaro may suspend or terminate accounts for:</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm"><AlertCircle className="h-4 w-4 text-amber-500" /> Illegal activity</li>
            <li className="flex items-center gap-2 text-sm"><AlertCircle className="h-4 w-4 text-amber-500" /> Fraud</li>
            <li className="flex items-center gap-2 text-sm"><AlertCircle className="h-4 w-4 text-amber-500" /> Violations</li>
            <li className="flex items-center gap-2 text-sm"><AlertCircle className="h-4 w-4 text-amber-500" /> Unsafe behaviour</li>
          </ul>
          <p className="text-sm text-muted-foreground mt-3">You may delete your account anytime.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">10</span>
            Governing Law
          </h3>
          <p className="text-muted-foreground">Jurisdiction: <strong>India</strong></p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">11</span>
            Changes to Terms
          </h3>
          <p className="text-muted-foreground">We may update these Terms. Continued use = acceptance.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">12</span>
            Grievance Officer (Required by Indian Law)
          </h3>
          <div className="bg-gradient-to-br from-orange-50 to-teal-50 rounded-xl p-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <UserCheck className="h-5 w-5 text-primary" />
                <span><strong>Name/Title:</strong> Grievance Officer</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span><strong>Email:</strong> {grievanceEmail}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span><strong>Location:</strong> {grievanceLocation}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <span><strong>Response time:</strong> Within 30 days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Privacy Policy
function PrivacyPolicy() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={Lock} 
        title="Privacy Policy" 
        subtitle="SwapKaro respects your privacy and complies with the Digital Personal Data Protection Act, 2023 (India)."
      />

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">1</span>
            Data We Collect
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            {['Name', 'Email', 'Phone (optional)', 'City / State', 'Listings', 'Messages', 'Device & usage data', 'Analytics data'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm bg-muted/50 p-3 rounded-lg">
                <CheckCircle className="h-4 w-4 text-green-500" /> {item}
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">2</span>
            Why We Use Your Data
          </h3>
          <p className="text-muted-foreground mb-3">To:</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Create and manage accounts</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Enable communication</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Improve safety</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Prevent fraud</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Comply with law</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Improve services</li>
          </ul>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-4">
            <p className="text-green-800 font-medium flex items-center gap-2">
              <Shield className="h-5 w-5" /> We do NOT sell personal data.
            </p>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">3</span>
            Legal Basis
          </h3>
          <p className="text-muted-foreground mb-3">Data is processed based on:</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> User consent</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Service necessity</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Security needs</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Legal requirements</li>
          </ul>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">4</span>
            Data Sharing
          </h3>
          <p className="text-muted-foreground mb-3">Data may be shared with:</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Hosting providers</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Fraud prevention tools</li>
            <li className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Law enforcement (if required)</li>
          </ul>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">5</span>
            Security
          </h3>
          <p className="text-muted-foreground">We apply reasonable safeguards, but no system is 100% secure.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">6</span>
            Your Rights Under DPDP Act
          </h3>
          <p className="text-muted-foreground mb-3">You may:</p>
          <div className="grid md:grid-cols-2 gap-3">
            {['Access your data', 'Correct inaccuracies', 'Withdraw consent', 'Delete your account'].map((right) => (
              <div key={right} className="flex items-center gap-2 text-sm bg-blue-50 p-3 rounded-lg text-blue-800">
                <CheckCircle className="h-4 w-4" /> {right}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-4">Contact grievance officer to exercise rights.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">7</span>
            Data Retention
          </h3>
          <p className="text-muted-foreground">Data is retained only as long as necessary.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">8</span>
            Children
          </h3>
          <p className="text-muted-foreground">Service not available to users under 18.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">9</span>
            Updates
          </h3>
          <p className="text-muted-foreground">Policy may be updated.</p>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-bold">10</span>
            Contact / Grievance
          </h3>
          <div className="bg-gradient-to-br from-orange-50 to-teal-50 rounded-xl p-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span><strong>Email:</strong> {grievanceEmail}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <span><strong>Response time:</strong> Within 30 days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Community Guidelines
function CommunityGuidelines() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={Users} 
        title="Community Guidelines" 
        subtitle="Help us maintain a safe marketplace."
      />

      <div className="space-y-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-green-800 flex items-center gap-2 mb-4">
            <CheckCircle className="h-6 w-6" /> Allowed
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Respectful communication
            </li>
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Honest item descriptions
            </li>
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Legal activity only
            </li>
          </ul>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-red-800 flex items-center gap-2 mb-4">
            <XCircle className="h-6 w-6" /> Not Allowed
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-red-700">
              <XCircle className="h-4 w-4" /> Fraud or scams
            </li>
            <li className="flex items-center gap-2 text-red-700">
              <XCircle className="h-4 w-4" /> Abuse or harassment
            </li>
            <li className="flex items-center gap-2 text-red-700">
              <XCircle className="h-4 w-4" /> Hate speech
            </li>
            <li className="flex items-center gap-2 text-red-700">
              <XCircle className="h-4 w-4" /> Spam
            </li>
            <li className="flex items-center gap-2 text-red-700">
              <XCircle className="h-4 w-4" /> Fake listings
            </li>
            <li className="flex items-center gap-2 text-red-700">
              <XCircle className="h-4 w-4" /> Illegal items
            </li>
          </ul>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-amber-800 font-medium flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" /> Violations may lead to bans.
          </p>
        </div>
      </div>
    </div>
  );
}

// Shipping Policy
function ShippingPolicy() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={Truck} 
        title="Shipping & Delivery Policy" 
        subtitle="SwapKaro does not provide delivery services."
      />

      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-4">Users are responsible for:</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-blue-700">
              <Package className="h-4 w-4" /> Shipping
            </li>
            <li className="flex items-center gap-2 text-blue-700">
              <Package className="h-4 w-4" /> Packaging
            </li>
            <li className="flex items-center gap-2 text-blue-700">
              <Package className="h-4 w-4" /> Tracking
            </li>
            <li className="flex items-center gap-2 text-blue-700">
              <Package className="h-4 w-4" /> Insurance (optional)
            </li>
            <li className="flex items-center gap-2 text-blue-700">
              <Package className="h-4 w-4" /> Delivery arrangements
            </li>
          </ul>
        </div>

        <div className="bg-gray-100 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">SwapKaro is not liable for:</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Delays
            </li>
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Damage
            </li>
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Loss
            </li>
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Courier disputes
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// Cancellation Policy
function CancellationPolicy() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={RotateCcw} 
        title="Cancellation & Refund Policy" 
        subtitle="SwapKaro does not process payments between users."
      />

      <div className="space-y-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-amber-800 mb-4">Therefore:</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-amber-700">
              <AlertCircle className="h-4 w-4" /> No refunds are issued by SwapKaro
            </li>
            <li className="flex items-center gap-2 text-amber-700">
              <AlertCircle className="h-4 w-4" /> No cancellations are processed by SwapKaro
            </li>
          </ul>
        </div>

        <div className="bg-muted/50 rounded-xl p-6">
          <p className="font-medium flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" /> Users must resolve disputes directly.
          </p>
        </div>
      </div>
    </div>
  );
}

// Disclaimer
function Disclaimer() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={AlertTriangle} 
        title="Disclaimer" 
        subtitle="SwapKaro is a neutral online platform."
      />

      <div className="space-y-6">
        <div className="bg-gray-100 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">We do NOT:</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Verify users or items
            </li>
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Guarantee condition
            </li>
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Participate in swaps
            </li>
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Mediate disputes
            </li>
            <li className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" /> Insure exchanges
            </li>
          </ul>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-amber-800 font-semibold flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" /> Users swap at their own risk.
          </p>
        </div>
      </div>
    </div>
  );
}

// Trust & Safety
function TrustSafety() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={Shield} 
        title="Trust & Safety Policy" 
        subtitle="SwapKaro promotes safe behaviour."
      />

      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-4">Tools Available</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-blue-700 bg-white p-3 rounded-lg">
              <Shield className="h-4 w-4" /> Report user
            </div>
            <div className="flex items-center gap-2 text-blue-700 bg-white p-3 rounded-lg">
              <Shield className="h-4 w-4" /> Report listing
            </div>
            <div className="flex items-center gap-2 text-blue-700 bg-white p-3 rounded-lg">
              <Shield className="h-4 w-4" /> Block user
            </div>
            <div className="flex items-center gap-2 text-blue-700 bg-white p-3 rounded-lg">
              <Shield className="h-4 w-4" /> Safety guidance
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-4">Safety Tips</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Verify items
            </li>
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Meet in public (if local)
            </li>
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Keep chat in-app
            </li>
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Avoid sharing sensitive info
            </li>
            <li className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-4 w-4" /> Use trusted couriers
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// Grievance Policy
function GrievancePolicy() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={MessageSquare} 
        title="Grievance Redressal Policy" 
        subtitle="As required under Indian law."
      />

      <div className="bg-gradient-to-br from-orange-50 to-teal-50 rounded-xl p-8">
        <h3 className="text-xl font-semibold mb-6 text-center">Grievance Officer</h3>
        <div className="space-y-4 max-w-md mx-auto">
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
            <Mail className="h-6 w-6 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{grievanceEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
            <MapPin className="h-6 w-6 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-medium">{grievanceLocation}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
            <Clock className="h-6 w-6 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Response Time</p>
              <p className="font-medium">Within 30 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Cookie Policy
function CookiePolicy() {
  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={Cookie} 
        title="Cookie Policy" 
        subtitle="SwapKaro may use cookies."
      />

      <div className="space-y-6">
        <div className="bg-muted/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">We use cookies to:</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-green-500" /> Improve functionality
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-green-500" /> Analyse usage
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-green-500" /> Remember preferences
            </li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-blue-800 flex items-center gap-2">
            <AlertCircle className="h-5 w-5" /> Users may disable cookies via browser settings.
          </p>
        </div>
      </div>
    </div>
  );
}

// FAQ
function FAQ() {
  const faqs = [
    {
      question: "What is SwapKaro?",
      answer: "A marketplace to swap items across India."
    },
    {
      question: "Do you charge fees?",
      answer: "Currently no. Future optional services may include fees."
    },
    {
      question: "Do you handle delivery?",
      answer: "No — users coordinate delivery."
    },
    {
      question: "Is swapping safe?",
      answer: "Follow our safety guidelines for best experience."
    }
  ];

  return (
    <div className="prose prose-gray max-w-none">
      <SectionHeader 
        icon={HelpCircle} 
        title="Frequently Asked Questions" 
        subtitle="Common questions about SwapKaro."
      />

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-muted/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" />
              {faq.question}
            </h3>
            <p className="text-muted-foreground">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
