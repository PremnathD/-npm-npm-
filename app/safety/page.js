'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeftRight, ChevronLeft, Shield, AlertTriangle, 
  CheckCircle, XCircle, MapPin, MessageSquare, Eye,
  Lock, Users, Phone, Camera, Truck, CreditCard,
  UserX, Flag, HelpCircle, Heart
} from 'lucide-react';
import Link from 'next/link';

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-orange-50">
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

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Badge className="mb-4 px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white">
              <Shield className="h-4 w-4 mr-2" />
              Your Safety Matters
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Safety <span className="bg-gradient-to-r from-teal-500 to-purple-600 bg-clip-text text-transparent">Tips</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Follow these guidelines to have a safe and successful swapping experience on SwapKaro.
            </p>
          </div>

          {/* Warning Banner */}
          <Card className="mb-8 border-2 border-amber-300 bg-amber-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertTriangle className="h-8 w-8 text-amber-600 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-bold text-amber-800 mb-2">Important Safety Notice</h3>
                  <p className="text-amber-700">
                    SwapKaro is a platform that connects users. We do not verify users, items, or participate in exchanges. 
                    Always exercise caution and use your best judgment when swapping with others.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Before Swapping */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Eye className="h-5 w-5 text-blue-600" />
              </div>
              Before You Swap
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-2 hover:border-blue-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Check User Profile</h3>
                      <p className="text-sm text-muted-foreground">
                        Review the other user&apos;s profile, bio, and listing history before initiating a swap.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-blue-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Camera className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Ask for More Photos</h3>
                      <p className="text-sm text-muted-foreground">
                        Request additional photos or videos of the item to verify its condition.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-blue-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Communicate In-App</h3>
                      <p className="text-sm text-muted-foreground">
                        Keep all conversations within SwapKaro for your protection and record-keeping.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-blue-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Ask Questions</h3>
                      <p className="text-sm text-muted-foreground">
                        Don&apos;t hesitate to ask detailed questions about the item&apos;s history, defects, or usage.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Meeting In Person */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <MapPin className="h-5 w-5 text-green-600" />
              </div>
              Meeting In Person
            </h2>
            <Card className="border-2 border-green-200">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-green-800 mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" /> DO
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Meet in public, well-lit places (malls, cafes, police station)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Bring a friend or family member along</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Meet during daylight hours</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Tell someone where you&apos;re going</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Inspect the item thoroughly before exchanging</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-red-800 mb-4 flex items-center gap-2">
                      <XCircle className="h-5 w-5" /> DON&apos;T
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2 text-sm">
                        <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>Meet at your home or their home</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>Meet in isolated or unfamiliar areas</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>Go alone late at night</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>Feel pressured to complete the swap</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>Ignore your gut feeling if something feels wrong</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Shipping Items */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Truck className="h-5 w-5 text-purple-600" />
              </div>
              Shipping Items
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-2 hover:border-purple-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Truck className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Use Trusted Couriers</h3>
                      <p className="text-sm text-muted-foreground">
                        Use reputable courier services like Delhivery, BlueDart, DTDC for shipping items.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-purple-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Camera className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Document Everything</h3>
                      <p className="text-sm text-muted-foreground">
                        Take photos/videos while packing and share tracking details with the other user.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-purple-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Insure Valuable Items</h3>
                      <p className="text-sm text-muted-foreground">
                        Consider shipping insurance for high-value items to protect against loss or damage.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-purple-200 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Eye className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Verify on Delivery</h3>
                      <p className="text-sm text-muted-foreground">
                        Open and inspect the package before accepting delivery when possible.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Red Flags */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <Flag className="h-5 w-5 text-red-600" />
              </div>
              Red Flags to Watch Out For
            </h2>
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { icon: CreditCard, text: 'Asks for advance payment or deposit' },
                    { icon: Phone, text: 'Pressures you to communicate outside the app' },
                    { icon: AlertTriangle, text: 'Offers seem too good to be true' },
                    { icon: UserX, text: 'Refuses to meet in public or show item' },
                    { icon: MessageSquare, text: 'Gives vague or inconsistent answers' },
                    { icon: Lock, text: 'Asks for personal/financial information' },
                    { icon: Truck, text: 'Wants you to ship first without guarantee' },
                    { icon: AlertTriangle, text: 'Creates urgency or pressure to act fast' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-white p-3 rounded-lg">
                      <item.icon className="h-5 w-5 text-red-600 flex-shrink-0" />
                      <span className="text-sm text-red-800">{item.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Never Do This */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <XCircle className="h-5 w-5 text-gray-600" />
              </div>
              Never Do This
            </h2>
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl">
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-800">Never make advance payments</p>
                      <p className="text-sm text-red-700">SwapKaro is a barter platform. No money should change hands before seeing the item.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl">
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-800">Never share sensitive information</p>
                      <p className="text-sm text-red-700">Don&apos;t share bank details, Aadhaar, PAN, or passwords with other users.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl">
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-800">Never ignore your instincts</p>
                      <p className="text-sm text-red-700">If something feels wrong, walk away. Your safety is more important than any swap.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Report Issues */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Flag className="h-5 w-5 text-orange-600" />
              </div>
              Report Issues
            </h2>
            <Card className="border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-teal-50">
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  If you encounter suspicious activity, scams, or unsafe behavior:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-xl text-center">
                    <Flag className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="font-semibold">Report User</p>
                    <p className="text-xs text-muted-foreground">From their profile</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl text-center">
                    <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="font-semibold">Report Listing</p>
                    <p className="text-xs text-muted-foreground">From item page</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl text-center">
                    <UserX className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="font-semibold">Block User</p>
                    <p className="text-xs text-muted-foreground">Stop all contact</p>
                  </div>
                </div>
                <Separator className="my-6" />
                <p className="text-sm text-center text-muted-foreground">
                  For serious concerns, contact your local police or cyber crime helpline: <strong>1930</strong>
                </p>
              </CardContent>
            </Card>
          </section>

          {/* CTA */}
          <div className="text-center">
            <Card className="bg-gradient-to-r from-teal-500 to-teal-600 text-white border-0">
              <CardContent className="p-8">
                <Heart className="h-12 w-12 mx-auto mb-4 opacity-80" />
                <h3 className="text-2xl font-bold mb-2">Stay Safe, Swap Happy!</h3>
                <p className="opacity-90 mb-6">
                  Following these guidelines will help ensure a positive experience for everyone.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/">
                    <Button size="lg" variant="secondary" className="text-lg px-8">
                      Start Browsing
                    </Button>
                  </Link>
                  <Link href="/legal">
                    <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white/20">
                      View All Policies
                    </Button>
                  </Link>
                </div>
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
