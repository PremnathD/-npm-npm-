'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeftRight, ChevronLeft, UserPlus, Package, Search, 
  RefreshCw, MessageSquare, CheckCircle, XCircle, Shield,
  Mail, User, MapPin, Tag, Filter, Heart, Send, Truck,
  AlertTriangle, ArrowRight, Sparkles, Clock, Users
} from 'lucide-react';
import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-teal-50">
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
            <Badge className="mb-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
              <Sparkles className="h-4 w-4 mr-2" />
              Simple & Easy
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              How <span className="bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">SwapKaro</span> Works
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Swap items in 6 simple steps. No money involved - just pure barter!
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {/* Step 1 */}
            <Card className="overflow-hidden border-2 hover:border-orange-200 transition-colors">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-20 bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center p-6">
                    <span className="text-4xl font-bold text-white">1</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                        <UserPlus className="h-6 w-6 text-orange-600" />
                      </div>
                      <h2 className="text-2xl font-bold">Create Your Free Account</h2>
                    </div>
                    <div className="space-y-3 text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-orange-500" />
                        <span>Sign up using your email</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-orange-500" />
                        <span>Complete your profile with name & location</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-orange-500" />
                        <span>Add a short bio if you like</span>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-orange-50 rounded-xl">
                      <p className="text-sm text-orange-800 flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        This helps others know you&apos;re a real person.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="overflow-hidden border-2 hover:border-teal-200 transition-colors">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-20 bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center p-6">
                    <span className="text-4xl font-bold text-white">2</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                        <Package className="h-6 w-6 text-teal-600" />
                      </div>
                      <h2 className="text-2xl font-bold">Post an Item You Want to Swap</h2>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Upload details of the item you want to exchange:
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {['Item name', 'Category', 'Condition', 'Description', 'Location', 'Photos'].map((item) => (
                        <div key={item} className="flex items-center gap-2 bg-teal-50 p-3 rounded-lg text-sm">
                          <CheckCircle className="h-4 w-4 text-teal-600" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-4 bg-teal-50 rounded-xl">
                      <p className="text-sm text-teal-800 flex items-center gap-2">
                        <Tag className="h-4 w-4" />
                        You can also add tags for easier discovery.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="overflow-hidden border-2 hover:border-purple-200 transition-colors">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-20 bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center p-6">
                    <span className="text-4xl font-bold text-white">3</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Search className="h-6 w-6 text-purple-600" />
                      </div>
                      <h2 className="text-2xl font-bold">Browse Items Posted by Others</h2>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Search or filter items by:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 bg-purple-50 p-3 rounded-lg">
                        <Filter className="h-4 w-4 text-purple-600" />
                        <span>Category</span>
                      </div>
                      <div className="flex items-center gap-2 bg-purple-50 p-3 rounded-lg">
                        <MapPin className="h-4 w-4 text-purple-600" />
                        <span>City / State</span>
                      </div>
                      <div className="flex items-center gap-2 bg-purple-50 p-3 rounded-lg">
                        <CheckCircle className="h-4 w-4 text-purple-600" />
                        <span>Condition</span>
                      </div>
                      <div className="flex items-center gap-2 bg-purple-50 p-3 rounded-lg">
                        <Search className="h-4 w-4 text-purple-600" />
                        <span>Keywords</span>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-purple-50 rounded-xl">
                      <p className="text-sm text-purple-800 flex items-center gap-2">
                        <Heart className="h-4 w-4" />
                        Find something you&apos;d like to swap for.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 4 */}
            <Card className="overflow-hidden border-2 hover:border-blue-200 transition-colors">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-20 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center p-6">
                    <span className="text-4xl font-bold text-white">4</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <RefreshCw className="h-6 w-6 text-blue-600" />
                      </div>
                      <h2 className="text-2xl font-bold">Propose a Swap</h2>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      On the item page, click <Badge className="bg-orange-500 text-white mx-1">&quot;Propose a Swap&quot;</Badge>
                    </p>
                    <p className="text-muted-foreground mb-3">Then:</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
                        <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                        <span>Select one of your listed items</span>
                      </div>
                      <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
                        <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                        <span>Add an optional message</span>
                      </div>
                      <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
                        <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                        <span>Submit the request</span>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-blue-50 rounded-xl">
                      <p className="text-sm text-blue-800 flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        The other user will receive your request.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 5 */}
            <Card className="overflow-hidden border-2 hover:border-amber-200 transition-colors">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-20 bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center p-6">
                    <span className="text-4xl font-bold text-white">5</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                        <MessageSquare className="h-6 w-6 text-amber-600" />
                      </div>
                      <h2 className="text-2xl font-bold">Accept, Reject, or Discuss</h2>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      The other user can:
                    </p>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="flex flex-col items-center gap-2 bg-green-50 p-4 rounded-xl text-center">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                        <span className="font-medium text-green-800">Accept</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 bg-red-50 p-4 rounded-xl text-center">
                        <XCircle className="h-8 w-8 text-red-600" />
                        <span className="font-medium text-red-800">Reject</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 bg-amber-50 p-4 rounded-xl text-center">
                        <MessageSquare className="h-8 w-8 text-amber-600" />
                        <span className="font-medium text-amber-800">Discuss</span>
                      </div>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-xl">
                      <p className="text-sm text-amber-800 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        You may also receive swap requests on your items.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 6 */}
            <Card className="overflow-hidden border-2 hover:border-green-200 transition-colors">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-20 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center p-6">
                    <span className="text-4xl font-bold text-white">6</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-bold">Complete the Swap</h2>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      If both users agree:
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 bg-green-50 p-3 rounded-lg">
                        <Truck className="h-5 w-5 text-green-600" />
                        <span>Arrange delivery or meet safely</span>
                      </div>
                      <div className="flex items-center gap-3 bg-green-50 p-3 rounded-lg">
                        <ArrowLeftRight className="h-5 w-5 text-green-600" />
                        <span>Exchange items</span>
                      </div>
                      <div className="flex items-center gap-3 bg-green-50 p-3 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span>Mark the swap as &quot;Completed&quot;</span>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-green-100 rounded-xl text-center">
                      <p className="text-lg font-bold text-green-800">🎉 That&apos;s it!</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Important Notice */}
          <Card className="mt-12 border-2 border-red-200 bg-red-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-800 mb-4">🔐 Important</h3>
                  <p className="text-red-700 mb-4">SwapKaro does not:</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-red-700">
                      <XCircle className="h-4 w-4" />
                      <span>Buy or sell items</span>
                    </div>
                    <div className="flex items-center gap-2 text-red-700">
                      <XCircle className="h-4 w-4" />
                      <span>Guarantee condition</span>
                    </div>
                    <div className="flex items-center gap-2 text-red-700">
                      <XCircle className="h-4 w-4" />
                      <span>Handle delivery</span>
                    </div>
                    <div className="flex items-center gap-2 text-red-700">
                      <XCircle className="h-4 w-4" />
                      <span>Mediate disputes</span>
                    </div>
                  </div>
                  <Separator className="my-4 bg-red-200" />
                  <p className="text-red-800 font-medium flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    All exchanges are user-to-user.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Swapping?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of Indians who are already exchanging items they don&apos;t need for things they want.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-lg px-8">
                  <Search className="h-5 w-5 mr-2" />
                  Start Browsing
                </Button>
              </Link>
              <Link href="/safety">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  <Shield className="h-5 w-5 mr-2" />
                  Safety Tips
                </Button>
              </Link>
            </div>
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
