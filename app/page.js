'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { 
  Search, Heart, MessageCircle, Bell, User, Plus, Menu, X, ArrowRight, 
  MapPin, Tag, RefreshCw, Shield, AlertTriangle, ChevronRight, Home,
  Package, Settings, LogOut, Filter, SlidersHorizontal, Eye, Clock,
  CheckCircle, XCircle, Send, Loader2, Trash2, Edit, Star, Users,
  FileText, BarChart3, Ban, ArrowLeftRight, Sparkles
} from 'lucide-react';

// Indian States and Cities Data
const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Chandigarh', 'Puducherry'
];

const majorCities = {
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Nellore'],
  'Bihar': ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga'],
  'Delhi': ['New Delhi', 'Central Delhi', 'South Delhi', 'North Delhi', 'East Delhi'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'],
  'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubli', 'Belgaum'],
  'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Navi Mumbai'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Noida', 'Ghaziabad'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri'],
};

const categories = [
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'fashion', name: 'Fashion', icon: '👕' },
  { id: 'home', name: 'Home & Garden', icon: '🏠' },
  { id: 'books', name: 'Books', icon: '📚' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'vehicles', name: 'Vehicles', icon: '🚗' },
  { id: 'toys', name: 'Toys & Games', icon: '🎮' },
  { id: 'music', name: 'Music', icon: '🎸' },
  { id: 'art', name: 'Art', icon: '🎨' },
  { id: 'pets', name: 'Pet Supplies', icon: '🐾' },
  { id: 'baby', name: 'Baby & Kids', icon: '👶' },
  { id: 'other', name: 'Other', icon: '📦' }
];

const conditions = [
  { id: 'new', name: 'Brand New' },
  { id: 'like_new', name: 'Like New' },
  { id: 'good', name: 'Good' },
  { id: 'fair', name: 'Fair' },
  { id: 'poor', name: 'For Parts' }
];

const placeholderImages = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
  home: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop',
  books: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop',
  sports: 'https://images.unsplash.com/photo-1461896836934-59a10b8d2000?w=400&h=300&fit=crop',
  vehicles: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
  toys: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop',
  music: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=300&fit=crop',
  art: 'https://images.unsplash.com/photo-1513519245088-0e12902e35a2?w=400&h=300&fit=crop',
  pets: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
  baby: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=300&fit=crop',
  other: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
  default: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
};

// API Helper
const api = {
  baseUrl: '/api',
  token: null,
  
  setToken(token) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('swapkaro_token', token);
    }
  },
  
  getToken() {
    if (this.token) return this.token;
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('swapkaro_token');
    }
    return this.token;
  },
  
  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('swapkaro_token');
    }
  },
  
  async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };
    
    const response = await fetch(`${this.baseUrl}/${endpoint}`, {
      ...options,
      headers,
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }
    return data;
  },
  
  get: (endpoint) => api.request(endpoint),
  post: (endpoint, body) => api.request(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint, body) => api.request(endpoint, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (endpoint) => api.request(endpoint, { method: 'DELETE' }),
};

// Components

function LoadingCard() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="h-48 w-full" />
      <CardContent className="p-4">
        <Skeleton className="h-5 w-3/4 mb-2" />
        <Skeleton className="h-4 w-1/2 mb-3" />
        <Skeleton className="h-4 w-full" />
      </CardContent>
    </Card>
  );
}

function ItemCard({ item, onView, onWishlist, isWishlisted, currentUser }) {
  const imageUrl = item.images?.[0] || placeholderImages[item.category] || placeholderImages.default;
  const categoryInfo = categories.find(c => c.id === item.category);
  
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 animate-fade-in cursor-pointer" onClick={() => onView(item)}>
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={item.title}
          className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 left-3 bg-white/90 text-foreground hover:bg-white">
          {categoryInfo?.icon} {categoryInfo?.name}
        </Badge>
        {currentUser && (
          <Button
            size="icon"
            variant="ghost"
            className={`absolute top-3 right-3 bg-white/90 hover:bg-white ${isWishlisted ? 'text-red-500' : 'text-muted-foreground'}`}
            onClick={(e) => {
              e.stopPropagation();
              onWishlist(item.id);
            }}
          >
            <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
          </Button>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
          {item.title}
        </h3>
        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{item.city}, {item.state}</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <Badge variant="secondary">{conditions.find(c => c.id === item.condition)?.name}</Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Eye className="h-4 w-4" />
            {item.views || 0}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Navbar({ currentUser, onLogin, onLogout, onNavigate, notifications, unreadCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <nav className="sticky top-0 z-50 glass border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <ArrowLeftRight className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">SwapKaro</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Button variant="ghost" onClick={() => onNavigate('home')}>
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
            <Button variant="ghost" onClick={() => onNavigate('browse')}>
              <Search className="h-4 w-4 mr-2" />
              Browse
            </Button>
            {currentUser && (
              <>
                <Button variant="ghost" onClick={() => onNavigate('my-items')}>
                  <Package className="h-4 w-4 mr-2" />
                  My Items
                </Button>
                <Button variant="ghost" onClick={() => onNavigate('swaps')}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Swaps
                </Button>
              </>
            )}
          </div>
          
          {/* Right Side */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <>
                <Button variant="ghost" size="icon" className="relative" onClick={() => onNavigate('notifications')}>
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onNavigate('messages')}>
                  <MessageCircle className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onNavigate('wishlist')}>
                  <Heart className="h-5 w-5" />
                </Button>
                <Button className="gradient-primary text-white hidden md:flex" onClick={() => onNavigate('create')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Post Item
                </Button>
                <Avatar className="cursor-pointer border-2 border-primary/20" onClick={() => onNavigate('profile')}>
                  <AvatarImage src={currentUser.profileImage} />
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {currentUser.name?.charAt(0)?.toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
              </>
            ) : (
              <Button className="gradient-primary text-white" onClick={onLogin}>
                Login / Sign Up
              </Button>
            )}
            
            {/* Mobile Menu Toggle */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t animate-slide-up">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}>
                <Home className="h-4 w-4 mr-2" /> Home
              </Button>
              <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('browse'); setMobileMenuOpen(false); }}>
                <Search className="h-4 w-4 mr-2" /> Browse Items
              </Button>
              {currentUser && (
                <>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('my-items'); setMobileMenuOpen(false); }}>
                    <Package className="h-4 w-4 mr-2" /> My Items
                  </Button>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('swaps'); setMobileMenuOpen(false); }}>
                    <RefreshCw className="h-4 w-4 mr-2" /> Swaps
                  </Button>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('wishlist'); setMobileMenuOpen(false); }}>
                    <Heart className="h-4 w-4 mr-2" /> Wishlist
                  </Button>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('profile'); setMobileMenuOpen(false); }}>
                    <User className="h-4 w-4 mr-2" /> Profile
                  </Button>
                  <Separator className="my-2" />
                  <Button className="gradient-primary text-white justify-start" onClick={() => { onNavigate('create'); setMobileMenuOpen(false); }}>
                    <Plus className="h-4 w-4 mr-2" /> Post Item
                  </Button>
                  <Button variant="ghost" className="justify-start text-destructive" onClick={() => { onLogout(); setMobileMenuOpen(false); }}>
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function AuthModal({ isOpen, onClose, onSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const endpoint = isLogin ? 'auth/login' : 'auth/register';
      const data = await api.post(endpoint, formData);
      api.setToken(data.token);
      toast.success(isLogin ? 'Welcome back!' : 'Account created successfully!');
      onSuccess(data.user);
      onClose();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            {isLogin ? 'Welcome Back!' : 'Join SwapKaro'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {isLogin ? 'Login to continue swapping' : 'Create account to start swapping'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required={!isLogin}
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              minLength={6}
            />
          </div>
          
          <Button type="submit" className="w-full gradient-primary text-white" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            {isLogin ? 'Login' : 'Create Account'}
          </Button>
        </form>
        
        <div className="text-center mt-4">
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function HeroSection({ onBrowse, onLogin, isLoggedIn }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-teal-50 py-20 md:py-32">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="mb-6 px-4 py-2 text-sm gradient-secondary text-white">
            🇮🇳 India's First P2P Swap Platform
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Swap What You Have,
            <br />
            <span className="text-gradient">Get What You Need</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Exchange items you don't need for things you want. No money involved - just pure barter. 
            Safe, easy, and totally free!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gradient-primary text-white text-lg px-8" onClick={onBrowse}>
              <Search className="h-5 w-5 mr-2" />
              Start Browsing
            </Button>
            {!isLoggedIn && (
              <Button size="lg" variant="outline" className="text-lg px-8" onClick={onLogin}>
                Create Free Account
              </Button>
            )}
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-secondary" />
              <span>Verified Users</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-primary" />
              <span>1000+ Swaps</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-accent" />
              <span>Pan India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategorySection({ onCategoryClick }) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Browse by Category
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <button
              key={category.id}
              className="p-4 rounded-2xl bg-muted hover:bg-primary/10 hover:shadow-lg transition-all duration-300 text-center group animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => onCategoryClick(category.id)}
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-primary">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function SafetyBanner() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-amber-800">Safety Tips</h4>
          <ul className="text-sm text-amber-700 mt-1 space-y-1">
            <li>• Meet in public places for exchanges</li>
            <li>• Never make advance payments</li>
            <li>• Verify items before swapping</li>
            <li>• Trust your instincts - if something feels wrong, don't proceed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function CreateItemModal({ isOpen, onClose, onSuccess, currentUser }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    condition: '',
    state: currentUser?.state || '',
    city: currentUser?.city || '',
    tags: '',
  });
  
  const availableCities = formData.state ? (majorCities[formData.state] || []) : [];
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const itemData = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        images: [placeholderImages[formData.category] || placeholderImages.default],
      };
      
      const newItem = await api.post('items', itemData);
      toast.success('Item posted successfully!');
      onSuccess(newItem);
      onClose();
      setFormData({
        title: '',
        description: '',
        category: '',
        condition: '',
        state: currentUser?.state || '',
        city: currentUser?.city || '',
        tags: '',
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Post New Item</DialogTitle>
          <DialogDescription>
            List an item you want to swap. Be descriptive to attract good offers!
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Item Title *</Label>
            <Input
              id="title"
              placeholder="e.g., iPhone 12 Pro in excellent condition"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe your item - condition, features, what you're looking to swap for..."
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Condition *</Label>
              <Select value={formData.condition} onValueChange={(v) => setFormData({ ...formData, condition: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  {conditions.map((cond) => (
                    <SelectItem key={cond.id} value={cond.id}>{cond.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>State *</Label>
              <Select value={formData.state} onValueChange={(v) => setFormData({ ...formData, state: v, city: '' })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {indianStates.map((state) => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>City *</Label>
              <Select value={formData.city} onValueChange={(v) => setFormData({ ...formData, city: v })} disabled={!formData.state}>
                <SelectTrigger>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {availableCities.map((city) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <Input
              id="tags"
              placeholder="e.g., apple, smartphone, trade"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>
          
          <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Image upload coming soon! For now, we'll use a placeholder image based on category.
            </p>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="gradient-primary text-white" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
              Post Item
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ItemDetailModal({ item, isOpen, onClose, currentUser, onSwapRequest, userItems }) {
  const [selectedMyItem, setSelectedMyItem] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSwapForm, setShowSwapForm] = useState(false);
  
  if (!item) return null;
  
  const imageUrl = item.images?.[0] || placeholderImages[item.category] || placeholderImages.default;
  const categoryInfo = categories.find(c => c.id === item.category);
  const conditionInfo = conditions.find(c => c.id === item.condition);
  const isOwnItem = currentUser && item.userId === currentUser.id;
  
  const handleSwapRequest = async () => {
    if (!selectedMyItem) {
      toast.error('Please select an item to offer');
      return;
    }
    
    setLoading(true);
    try {
      await api.post('swaps', {
        ownerItemId: item.id,
        requesterItemId: selectedMyItem,
        message,
      });
      toast.success('Swap request sent!');
      onSwapRequest();
      onClose();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <img 
              src={imageUrl} 
              alt={item.title}
              className="w-full h-64 md:h-80 object-cover rounded-xl"
            />
          </div>
          
          <div className="space-y-4">
            <div>
              <Badge className="mb-2">{categoryInfo?.icon} {categoryInfo?.name}</Badge>
              <h2 className="text-2xl font-bold">{item.title}</h2>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {item.city}, {item.state}
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                {item.views || 0} views
              </div>
            </div>
            
            <Badge variant="secondary">{conditionInfo?.name}</Badge>
            
            <p className="text-muted-foreground">{item.description}</p>
            
            {item.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag, i) => (
                  <Badge key={i} variant="outline" className="text-xs">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            
            {item.owner && (
              <a href={`/user/${item.owner.id}`} className="flex items-center gap-3 p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors cursor-pointer">
                <Avatar>
                  <AvatarImage src={item.owner.profileImage} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {item.owner.name?.charAt(0)?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium hover:text-primary transition-colors">{item.owner.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.owner.city}, {item.owner.state}
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </a>
            )}
          </div>
        </div>
        
        {!isOwnItem && currentUser && (
          <div className="mt-6 pt-6 border-t">
            {!showSwapForm ? (
              <Button className="w-full gradient-primary text-white" onClick={() => setShowSwapForm(true)}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Propose a Swap
              </Button>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-semibold">Select your item to offer</h3>
                {userItems?.length > 0 ? (
                  <>
                    <Select value={selectedMyItem} onValueChange={setSelectedMyItem}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose an item to offer" />
                      </SelectTrigger>
                      <SelectContent>
                        {userItems.map((myItem) => (
                          <SelectItem key={myItem.id} value={myItem.id}>
                            {myItem.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Textarea
                      placeholder="Add a message (optional)"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={2}
                    />
                    
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setShowSwapForm(false)} className="flex-1">
                        Cancel
                      </Button>
                      <Button 
                        className="flex-1 gradient-primary text-white" 
                        onClick={handleSwapRequest}
                        disabled={loading || !selectedMyItem}
                      >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                        Send Request
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    <Package className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>You need to post an item first to propose a swap</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {!currentUser && (
          <div className="mt-6 pt-6 border-t text-center">
            <p className="text-muted-foreground mb-3">Login to propose a swap</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ProfileSection({ user, isOwnProfile, onEdit, onLogout }) {
  if (!user) return null;
  
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="overflow-hidden">
        <div className="h-32 gradient-primary"></div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-16">
            <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
              <AvatarImage src={user.profileImage} />
              <AvatarFallback className="text-4xl bg-primary/10 text-primary">
                {user.name?.charAt(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-muted-foreground flex items-center justify-center sm:justify-start gap-1">
                <MapPin className="h-4 w-4" />
                {user.city || 'City'}, {user.state || 'State'}
              </p>
            </div>
            {isOwnProfile && (
              <div className="flex gap-2">
                <Button variant="outline" onClick={onEdit}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="text-destructive" onClick={onLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
          
          {user.bio && (
            <p className="mt-6 text-muted-foreground">{user.bio}</p>
          )}
          
          <div className="grid grid-cols-3 gap-4 mt-6 text-center">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-primary">{user.itemCount || 0}</p>
              <p className="text-sm text-muted-foreground">Items</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-secondary">0</p>
              <p className="text-sm text-muted-foreground">Swaps</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-2xl font-bold text-accent">5.0</p>
              <p className="text-sm text-muted-foreground">Rating</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function EditProfileModal({ isOpen, onClose, user, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    state: user?.state || '',
    city: user?.city || '',
    phone: user?.phone || '',
  });
  
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        state: user.state || '',
        city: user.city || '',
        phone: user.phone || '',
      });
    }
  }, [user]);
  
  const availableCities = formData.state ? (majorCities[formData.state] || []) : [];
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const updatedUser = await api.put('me', formData);
      toast.success('Profile updated!');
      onSuccess(updatedUser);
      onClose();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Tell others about yourself..."
              rows={3}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>State</Label>
              <Select value={formData.state} onValueChange={(v) => setFormData({ ...formData, state: v, city: '' })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {indianStates.map((state) => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>City</Label>
              <Select value={formData.city} onValueChange={(v) => setFormData({ ...formData, city: v })} disabled={!formData.state}>
                <SelectTrigger>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {availableCities.map((city) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone (optional)</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 XXXXX XXXXX"
            />
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="gradient-primary text-white" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SwapsSection({ swaps, currentUser, onUpdateSwap, loading }) {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4">
            <div className="flex gap-4">
              <Skeleton className="h-20 w-20 rounded" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }
  
  if (!swaps?.length) {
    return (
      <div className="text-center py-12">
        <RefreshCw className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium">No swaps yet</h3>
        <p className="text-muted-foreground">Your swap requests will appear here</p>
      </div>
    );
  }
  
  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-gray-100 text-gray-800',
    };
    return styles[status] || styles.pending;
  };
  
  return (
    <div className="space-y-4">
      {swaps.map((swap) => {
        const isRequester = swap.requesterId === currentUser.id;
        const otherItem = isRequester ? swap.ownerItem : swap.requesterItem;
        const myItem = isRequester ? swap.requesterItem : swap.ownerItem;
        const otherUser = isRequester ? swap.owner : swap.requester;
        
        return (
          <Card key={swap.id} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex items-center gap-4 flex-1">
                <img
                  src={myItem?.images?.[0] || placeholderImages.default}
                  alt={myItem?.title}
                  className="h-20 w-20 object-cover rounded-lg"
                />
                <ArrowLeftRight className="h-5 w-5 text-muted-foreground" />
                <img
                  src={otherItem?.images?.[0] || placeholderImages.default}
                  alt={otherItem?.title}
                  className="h-20 w-20 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {myItem?.title} ↔ {otherItem?.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {isRequester ? 'You requested' : 'Requested by'} {otherUser?.name}
                  </p>
                  <Badge className={`mt-2 ${getStatusBadge(swap.status)}`}>
                    {swap.status.charAt(0).toUpperCase() + swap.status.slice(1)}
                  </Badge>
                </div>
              </div>
              
              {swap.status === 'pending' && !isRequester && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => onUpdateSwap(swap.id, 'accepted')}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Accept
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => onUpdateSwap(swap.id, 'rejected')}
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Reject
                  </Button>
                </div>
              )}
              
              {swap.status === 'pending' && isRequester && (
                <Button
                  size="sm"
                  variant="outline"
                  className="text-muted-foreground"
                  onClick={() => onUpdateSwap(swap.id, 'cancelled')}
                >
                  Cancel Request
                </Button>
              )}
              
              {swap.status === 'accepted' && (
                <Button
                  size="sm"
                  className="gradient-secondary text-white"
                  onClick={() => onUpdateSwap(swap.id, 'completed')}
                >
                  Mark Complete
                </Button>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function MessagesSection({ chats, onSelectChat, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 p-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  
  if (!chats?.length) {
    return (
      <div className="text-center py-12">
        <MessageCircle className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium">No messages yet</h3>
        <p className="text-muted-foreground">Start a conversation by browsing items</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-1">
      {chats.map((chat) => (
        <button
          key={chat._id}
          className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
          onClick={() => onSelectChat(chat.otherUser)}
        >
          <Avatar>
            <AvatarImage src={chat.otherUser?.profileImage} />
            <AvatarFallback className="bg-primary/10 text-primary">
              {chat.otherUser?.name?.charAt(0)?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="font-medium truncate">{chat.otherUser?.name}</p>
              <span className="text-xs text-muted-foreground">
                {new Date(chat.lastMessage?.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm text-muted-foreground truncate">
              {chat.lastMessage?.content}
            </p>
          </div>
          {chat.unreadCount > 0 && (
            <Badge className="bg-primary text-primary-foreground">
              {chat.unreadCount}
            </Badge>
          )}
        </button>
      ))}
    </div>
  );
}

function ChatWindow({ otherUser, messages, onSend, onBack, loading }) {
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  
  const handleSend = async () => {
    if (!newMessage.trim()) return;
    setSending(true);
    try {
      await onSend(otherUser.id, newMessage);
      setNewMessage('');
    } finally {
      setSending(false);
    }
  };
  
  return (
    <div className="flex flex-col h-[60vh]">
      <div className="flex items-center gap-3 p-4 border-b">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ChevronRight className="h-5 w-5 rotate-180" />
        </Button>
        <Avatar>
          <AvatarImage src={otherUser?.profileImage} />
          <AvatarFallback className="bg-primary/10 text-primary">
            {otherUser?.name?.charAt(0)?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{otherUser?.name}</p>
          <p className="text-xs text-muted-foreground">{otherUser?.city}</p>
        </div>
      </div>
      
      <ScrollArea className="flex-1 p-4">
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : messages?.length ? (
          <div className="space-y-3">
            {messages.map((msg) => {
              const isOwn = msg.senderId !== otherUser.id;
              return (
                <div key={msg.id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                    isOwn ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted rounded-bl-md'
                  }`}>
                    <p>{msg.content}</p>
                    <p className={`text-xs mt-1 ${isOwn ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No messages yet. Say hi!</p>
        )}
      </ScrollArea>
      
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button className="gradient-primary text-white" onClick={handleSend} disabled={sending || !newMessage.trim()}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <ArrowLeftRight className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">SwapKaro</span>
            </div>
            <p className="text-muted">
              India&apos;s trusted peer-to-peer swap marketplace. Exchange what you have for what you need.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted">
              <li><a href="/how-it-works" className="hover:text-background transition-colors">How it Works</a></li>
              <li><a href="/" className="hover:text-background transition-colors">Browse Items</a></li>
              <li><a href="/" className="hover:text-background transition-colors">Post an Item</a></li>
              <li><a href="/safety" className="hover:text-background transition-colors">Safety Tips</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-muted">
              <li><a href="/legal" className="hover:text-background transition-colors">Terms of Service</a></li>
              <li><a href="/legal" className="hover:text-background transition-colors">Privacy Policy</a></li>
              <li><a href="/legal" className="hover:text-background transition-colors">Disclaimer</a></li>
              <li><a href="/legal" className="hover:text-background transition-colors">Community Guidelines</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-muted">
              <li><a href="/legal" className="hover:text-background transition-colors">FAQ</a></li>
              <li><a href="/legal" className="hover:text-background transition-colors">Grievance Redressal</a></li>
              <li><a href="/safety" className="hover:text-background transition-colors">Trust & Safety</a></li>
              <li><a href="/legal" className="hover:text-background transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <Separator className="my-8 bg-muted/20" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>© 2024 SwapKaro. Made with ❤️ in India</p>
          <p className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            100% Free • No Hidden Charges
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
export default function SwapKaroApp() {
  // State
  const [currentView, setCurrentView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [createItemModalOpen, setCreateItemModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemDetailModalOpen, setItemDetailModalOpen] = useState(false);
  
  // Data state
  const [items, setItems] = useState([]);
  const [myItems, setMyItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  
  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [conditionFilter, setConditionFilter] = useState('');
  
  // Loading states
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  
  // Load initial data
  useEffect(() => {
    const initApp = async () => {
      const token = api.getToken();
      if (token) {
        try {
          const user = await api.get('me');
          setCurrentUser(user);
          setWishlist(user.wishlist || []);
        } catch (error) {
          api.clearToken();
        }
      }
      await fetchItems();
      setLoading(false);
    };
    
    initApp();
  }, []);
  
  // Fetch items
  const fetchItems = useCallback(async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.category || categoryFilter) params.set('category', filters.category || categoryFilter);
      if (filters.state || stateFilter) params.set('state', filters.state || stateFilter);
      if (filters.condition || conditionFilter) params.set('condition', filters.condition || conditionFilter);
      if (filters.search || searchQuery) params.set('search', filters.search || searchQuery);
      
      const data = await api.get(`items?${params.toString()}`);
      setItems(data.items || []);
    } catch (error) {
      console.error('Failed to fetch items:', error);
    }
  }, [categoryFilter, stateFilter, conditionFilter, searchQuery]);
  
  // Fetch user data
  const fetchUserData = useCallback(async () => {
    if (!currentUser) return;
    
    try {
      const [myItemsData, wishlistData, swapsData, chatsData, notificationsData] = await Promise.all([
        api.get('my-items'),
        api.get('wishlist'),
        api.get('swaps'),
        api.get('chats'),
        api.get('notifications'),
      ]);
      
      setMyItems(myItemsData);
      setWishlistItems(wishlistData);
      setSwaps(swapsData);
      setChats(chatsData);
      setNotifications(notificationsData);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    }
  }, [currentUser]);
  
  useEffect(() => {
    if (currentUser) {
      fetchUserData();
    }
  }, [currentUser, fetchUserData]);
  
  // Navigation handler
  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'create' && currentUser) {
      setCreateItemModalOpen(true);
    }
    if (view === 'browse') {
      fetchItems();
    }
  };
  
  // Auth handlers
  const handleLogin = () => setAuthModalOpen(true);
  
  const handleLogout = () => {
    api.clearToken();
    setCurrentUser(null);
    setMyItems([]);
    setWishlist([]);
    setSwaps([]);
    setChats([]);
    setNotifications([]);
    setCurrentView('home');
    toast.success('Logged out successfully');
  };
  
  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setWishlist(user.wishlist || []);
  };
  
  // Item handlers
  const handleViewItem = async (item) => {
    try {
      const fullItem = await api.get(`items/${item.id}`);
      setSelectedItem(fullItem);
      setItemDetailModalOpen(true);
    } catch (error) {
      toast.error('Failed to load item details');
    }
  };
  
  const handleWishlistToggle = async (itemId) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    
    try {
      const result = await api.post('wishlist', { itemId });
      if (result.added) {
        setWishlist([...wishlist, itemId]);
        toast.success('Added to wishlist');
      } else {
        setWishlist(wishlist.filter(id => id !== itemId));
        toast.success('Removed from wishlist');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  const handleItemCreated = (newItem) => {
    setMyItems([newItem, ...myItems]);
    fetchItems();
  };
  
  // Swap handlers
  const handleUpdateSwap = async (swapId, status) => {
    try {
      await api.put(`swaps/${swapId}`, { status });
      toast.success(`Swap ${status}`);
      fetchUserData();
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  // Message handlers
  const handleSendMessage = async (receiverId, content) => {
    try {
      await api.post('messages', { receiverId, content });
      const newMessages = await api.get(`messages/${receiverId}`);
      setMessages(newMessages);
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  const handleSelectChat = async (user) => {
    setSelectedChatUser(user);
    try {
      const chatMessages = await api.get(`messages/${user.id}`);
      setMessages(chatMessages);
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  };
  
  // Category click handler
  const handleCategoryClick = (category) => {
    setCategoryFilter(category);
    setCurrentView('browse');
    fetchItems({ category });
  };
  
  // Search handler
  const handleSearch = () => {
    fetchItems({ search: searchQuery });
  };
  
  const unreadNotifications = notifications.filter(n => !n.read).length;
  
  // Render content based on view
  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <HeroSection 
              onBrowse={() => handleNavigate('browse')} 
              onLogin={handleLogin}
              isLoggedIn={!!currentUser}
            />
            <CategorySection onCategoryClick={handleCategoryClick} />
            
            {/* Latest Items */}
            <section className="py-16 bg-muted/30">
              <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold">Latest Items</h2>
                  <Button variant="ghost" onClick={() => handleNavigate('browse')}>
                    View All <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
                
                {loading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => <LoadingCard key={i} />)}
                  </div>
                ) : items.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.slice(0, 8).map((item) => (
                      <ItemCard
                        key={item.id}
                        item={item}
                        onView={handleViewItem}
                        onWishlist={handleWishlistToggle}
                        isWishlisted={wishlist.includes(item.id)}
                        currentUser={currentUser}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-medium">No items yet</h3>
                    <p className="text-muted-foreground mb-4">Be the first to post an item!</p>
                    <Button className="gradient-primary text-white" onClick={() => {
                      if (currentUser) {
                        setCreateItemModalOpen(true);
                      } else {
                        setAuthModalOpen(true);
                      }
                    }}>
                      <Plus className="h-4 w-4 mr-2" />
                      Post First Item
                    </Button>
                  </div>
                )}
              </div>
            </section>
          </>
        );
      
      case 'browse':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <SafetyBanner />
              
              {/* Search & Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1 flex gap-2">
                  <Input
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    className="flex-1"
                  />
                  <Button className="gradient-primary text-white" onClick={handleSearch}>
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Select value={categoryFilter || 'all'} onValueChange={(v) => { const val = v === 'all' ? '' : v; setCategoryFilter(val); fetchItems({ category: val }); }}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>{cat.icon} {cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={stateFilter || 'all'} onValueChange={(v) => { const val = v === 'all' ? '' : v; setStateFilter(val); fetchItems({ state: val }); }}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      {indianStates.map((state) => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={conditionFilter || 'all'} onValueChange={(v) => { const val = v === 'all' ? '' : v; setConditionFilter(val); fetchItems({ condition: val }); }}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Conditions</SelectItem>
                      {conditions.map((cond) => (
                        <SelectItem key={cond.id} value={cond.id}>{cond.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {(categoryFilter || stateFilter || conditionFilter || searchQuery) && (
                    <Button variant="ghost" onClick={() => {
                      setCategoryFilter('');
                      setStateFilter('');
                      setConditionFilter('');
                      setSearchQuery('');
                      fetchItems({});
                    }}>
                      Clear Filters
                    </Button>
                  )}
                </div>
              </div>
              
              {/* Items Grid */}
              {items.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {items.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      onView={handleViewItem}
                      onWishlist={handleWishlistToggle}
                      isWishlisted={wishlist.includes(item.id)}
                      currentUser={currentUser}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No items found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters</p>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'profile':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <ProfileSection
                user={currentUser}
                isOwnProfile={true}
                onEdit={() => setEditProfileModalOpen(true)}
                onLogout={handleLogout}
              />
              
              {/* User's Items */}
              <div className="max-w-2xl mx-auto mt-8">
                <h3 className="text-xl font-bold mb-4">My Listed Items</h3>
                {myItems.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {myItems.map((item) => (
                      <ItemCard
                        key={item.id}
                        item={item}
                        onView={handleViewItem}
                        onWishlist={handleWishlistToggle}
                        isWishlisted={wishlist.includes(item.id)}
                        currentUser={currentUser}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-muted/30 rounded-lg">
                    <Package className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
                    <p className="text-muted-foreground">No items listed yet</p>
                    <Button className="mt-4 gradient-primary text-white" onClick={() => setCreateItemModalOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Post Your First Item
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      
      case 'my-items':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">My Items</h2>
                <Button className="gradient-primary text-white" onClick={() => setCreateItemModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Post New Item
                </Button>
              </div>
              
              {myItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {myItems.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      onView={handleViewItem}
                      onWishlist={handleWishlistToggle}
                      isWishlisted={wishlist.includes(item.id)}
                      currentUser={currentUser}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No items yet</h3>
                  <p className="text-muted-foreground mb-4">Start swapping by posting your first item</p>
                  <Button className="gradient-primary text-white" onClick={() => setCreateItemModalOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Post Item
                  </Button>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'wishlist':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold mb-8">My Wishlist</h2>
              
              {wishlistItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {wishlistItems.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      onView={handleViewItem}
                      onWishlist={handleWishlistToggle}
                      isWishlisted={true}
                      currentUser={currentUser}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Heart className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">Wishlist is empty</h3>
                  <p className="text-muted-foreground mb-4">Save items you're interested in</p>
                  <Button variant="outline" onClick={() => handleNavigate('browse')}>
                    Browse Items
                  </Button>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'swaps':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4 max-w-3xl">
              <h2 className="text-2xl font-bold mb-8">My Swaps</h2>
              <SwapsSection
                swaps={swaps}
                currentUser={currentUser}
                onUpdateSwap={handleUpdateSwap}
                loading={loading}
              />
            </div>
          </section>
        );
      
      case 'messages':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4 max-w-2xl">
              <h2 className="text-2xl font-bold mb-8">Messages</h2>
              <Card>
                {selectedChatUser ? (
                  <ChatWindow
                    otherUser={selectedChatUser}
                    messages={messages}
                    onSend={handleSendMessage}
                    onBack={() => setSelectedChatUser(null)}
                    loading={loading}
                  />
                ) : (
                  <MessagesSection
                    chats={chats}
                    onSelectChat={handleSelectChat}
                    loading={loading}
                  />
                )}
              </Card>
            </div>
          </section>
        );
      
      case 'notifications':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4 max-w-2xl">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Notifications</h2>
                {unreadNotifications > 0 && (
                  <Button variant="ghost" onClick={async () => {
                    await api.post('notifications/read', {});
                    setNotifications(notifications.map(n => ({ ...n, read: true })));
                  }}>
                    Mark all as read
                  </Button>
                )}
              </div>
              
              {notifications.length > 0 ? (
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <Card key={notif.id} className={`p-4 ${!notif.read ? 'bg-primary/5 border-primary/20' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          notif.type === 'swap_request' ? 'bg-primary/10 text-primary' :
                          notif.type === 'new_message' ? 'bg-secondary/10 text-secondary' :
                          'bg-muted'
                        }`}>
                          {notif.type === 'swap_request' && <RefreshCw className="h-5 w-5" />}
                          {notif.type === 'new_message' && <MessageCircle className="h-5 w-5" />}
                          {notif.type === 'swap_update' && <CheckCircle className="h-5 w-5" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{notif.title}</p>
                          <p className="text-sm text-muted-foreground">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(notif.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No notifications</h3>
                  <p className="text-muted-foreground">You're all caught up!</p>
                </div>
              )}
            </div>
          </section>
        );
      
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        notifications={notifications}
        unreadCount={unreadNotifications}
      />
      
      <main className="flex-1">
        {renderContent()}
      </main>
      
      <Footer />
      
      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
      
      <CreateItemModal
        isOpen={createItemModalOpen}
        onClose={() => setCreateItemModalOpen(false)}
        onSuccess={handleItemCreated}
        currentUser={currentUser}
      />
      
      <EditProfileModal
        isOpen={editProfileModalOpen}
        onClose={() => setEditProfileModalOpen(false)}
        user={currentUser}
        onSuccess={(updatedUser) => setCurrentUser(updatedUser)}
      />
      
      <ItemDetailModal
        item={selectedItem}
        isOpen={itemDetailModalOpen}
        onClose={() => setItemDetailModalOpen(false)}
        currentUser={currentUser}
        onSwapRequest={fetchUserData}
        userItems={myItems}
      />
    </div>
  );
}
