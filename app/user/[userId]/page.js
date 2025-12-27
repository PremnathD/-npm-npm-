'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { 
  ArrowLeftRight, ChevronLeft, MapPin, Calendar, Star, Package, 
  RefreshCw, MessageSquare, Eye, Flag, Ban, Shield, User,
  CheckCircle, Clock, Loader2, AlertTriangle, Heart, StarIcon
} from 'lucide-react';
import Link from 'next/link';

// API Helper
const api = {
  baseUrl: '/api',
  
  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('swapkaro_token');
    }
    return null;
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
};

// Placeholder images by category
const placeholderImages = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
  home: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop',
  books: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop',
  sports: 'https://images.unsplash.com/photo-1461896836934-59a10b8d2000?w=400&h=300&fit=crop',
  default: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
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

// Star Rating Component
function StarRating({ rating, size = 'md', interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5];
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  };
  
  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && onChange?.(star)}
          className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
        >
          <Star 
            className={`${sizeClasses[size]} ${
              star <= rating 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'fill-gray-200 text-gray-200'
            }`} 
          />
        </button>
      ))}
    </div>
  );
}

// Stats Card Component
function StatsCard({ icon: Icon, label, value, color }) {
  const colorClasses = {
    orange: 'bg-orange-100 text-orange-600',
    teal: 'bg-teal-100 text-teal-600',
    purple: 'bg-purple-100 text-purple-600',
    blue: 'bg-blue-100 text-blue-600',
  };
  
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-4 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

// Item Card Component
function ItemCard({ item }) {
  const imageUrl = item.images?.[0] || placeholderImages[item.category] || placeholderImages.default;
  const categoryInfo = categories.find(c => c.id === item.category);
  const conditionInfo = conditions.find(c => c.id === item.condition);
  
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={item.title}
          className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-2 left-2 bg-white/90 text-foreground text-xs">
          {categoryInfo?.icon} {categoryInfo?.name}
        </Badge>
      </div>
      <CardContent className="p-3">
        <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
          {item.title}
        </h3>
        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>{item.city}</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Badge variant="secondary" className="text-xs">{conditionInfo?.name}</Badge>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Eye className="h-3 w-3" />
            {item.views || 0}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Swap Card Component
function SwapCard({ swap, userId }) {
  const isRequester = swap.requesterId === userId;
  const myItem = isRequester ? swap.requesterItem : swap.ownerItem;
  const theirItem = isRequester ? swap.ownerItem : swap.requesterItem;
  
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2">
            <img
              src={myItem?.images?.[0] || placeholderImages.default}
              alt={myItem?.title}
              className="h-14 w-14 object-cover rounded-lg"
            />
            <ArrowLeftRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <img
              src={theirItem?.images?.[0] || placeholderImages.default}
              alt={theirItem?.title}
              className="h-14 w-14 object-cover rounded-lg"
            />
          </div>
          <div className="text-right">
            <Badge className="bg-green-100 text-green-800">
              <CheckCircle className="h-3 w-3 mr-1" />
              Completed
            </Badge>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(swap.updatedAt || swap.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>
        <div className="mt-3 text-sm">
          <p className="text-muted-foreground truncate">
            <span className="font-medium text-foreground">{myItem?.title}</span>
            {' ↔ '}
            <span className="font-medium text-foreground">{theirItem?.title}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// Review Card Component
function ReviewCard({ review }) {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={review.reviewer?.profileImage} />
              <AvatarFallback className="bg-primary/10 text-primary text-sm">
                {review.reviewer?.name?.charAt(0)?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm">{review.reviewer?.name || 'Anonymous'}</p>
              <StarRating rating={review.rating} size="sm" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {new Date(review.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })}
          </p>
        </div>
        <p className="text-sm text-muted-foreground mt-3">{review.comment}</p>
        {review.swapItem && (
          <div className="mt-3 pt-3 border-t flex items-center gap-2 text-xs text-muted-foreground">
            <RefreshCw className="h-3 w-3" />
            <span>Swapped: {review.swapItem}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Loading Skeleton
function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="space-y-2 text-center sm:text-left">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1,2,3,4].map(i => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

// Report Modal
function ReportModal({ isOpen, onClose, userId, userName }) {
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async () => {
    if (!reason) {
      toast.error('Please select a reason');
      return;
    }
    
    setLoading(true);
    try {
      await api.post('reports', {
        type: 'user',
        targetId: userId,
        reason,
        details
      });
      toast.success('Report submitted successfully');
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
          <DialogTitle className="flex items-center gap-2">
            <Flag className="h-5 w-5 text-red-500" />
            Report User
          </DialogTitle>
          <DialogDescription>
            Report {userName} for violating community guidelines
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>Reason for Report *</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select a reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="spam">Spam or fake profile</SelectItem>
                <SelectItem value="scam">Scam or fraud</SelectItem>
                <SelectItem value="harassment">Harassment or abuse</SelectItem>
                <SelectItem value="inappropriate">Inappropriate content</SelectItem>
                <SelectItem value="fake_items">Fake or misleading listings</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label>Additional Details (Optional)</Label>
            <Textarea
              placeholder="Provide more details about the issue..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
            />
          </div>
        </div>
        
        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button 
            variant="destructive" 
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Submit Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Review Modal
function ReviewModal({ isOpen, onClose, userId, userName, onSuccess }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async () => {
    if (!comment.trim()) {
      toast.error('Please write a review');
      return;
    }
    
    setLoading(true);
    try {
      await api.post('reviews', {
        userId,
        rating,
        comment
      });
      toast.success('Review submitted successfully');
      onSuccess?.();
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
          <DialogTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Write a Review
          </DialogTitle>
          <DialogDescription>
            Share your experience swapping with {userName}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>Rating</Label>
            <div className="flex items-center gap-2">
              <StarRating rating={rating} size="lg" interactive onChange={setRating} />
              <span className="text-sm text-muted-foreground">({rating}/5)</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Your Review *</Label>
            <Textarea
              placeholder="How was your experience? Was the item as described? Was communication good?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
            />
          </div>
        </div>
        
        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button 
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Submit Review
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Main User Profile Page
export default function UserProfilePage({ params }) {
  const resolvedParams = use(params);
  const userId = resolvedParams.userId;
  
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ swaps: 0, listings: 0, rating: 0, reviews: 0 });
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [canReview, setCanReview] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Load profile data
  useEffect(() => {
    const loadProfile = async () => {
      try {
        // Get current user if logged in
        const token = api.getToken();
        if (token) {
          try {
            const me = await api.get('me');
            setCurrentUser(me);
          } catch (e) {
            // Not logged in
          }
        }
        
        // Get user profile
        const userData = await api.get(`users/${userId}`);
        setUser(userData);
        setItems(userData.items || []);
        
        // Get user's completed swaps
        const swapsData = await api.get(`users/${userId}/swaps`);
        setSwaps(swapsData.swaps || []);
        
        // Get user's reviews
        const reviewsData = await api.get(`users/${userId}/reviews`);
        setReviews(reviewsData.reviews || []);
        
        // Calculate stats
        const completedSwaps = swapsData.swaps?.filter(s => s.status === 'completed') || [];
        const avgRating = reviewsData.reviews?.length > 0
          ? reviewsData.reviews.reduce((sum, r) => sum + r.rating, 0) / reviewsData.reviews.length
          : 0;
        
        setStats({
          swaps: completedSwaps.length,
          listings: userData.items?.length || 0,
          rating: avgRating.toFixed(1),
          reviews: reviewsData.reviews?.length || 0
        });
        
        // Check if current user can review
        setCanReview(reviewsData.canReview || false);
        
      } catch (error) {
        console.error('Failed to load profile:', error);
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    
    loadProfile();
  }, [userId]);
  
  // Handle block user
  const handleBlock = async () => {
    if (!currentUser) {
      toast.error('Please login to block users');
      return;
    }
    
    try {
      await api.post('block', { userId });
      toast.success('User blocked successfully');
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  // Format member since date
  const formatMemberSince = (date) => {
    if (!date) return 'Unknown';
    return new Date(date).toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric'
    });
  };
  
  const isOwnProfile = currentUser?.id === userId;
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-teal-50">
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
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <ProfileSkeleton />
        </main>
      </div>
    );
  }
  
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-teal-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center p-8">
          <User className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
          <h2 className="text-xl font-bold mb-2">User Not Found</h2>
          <p className="text-muted-foreground mb-4">This profile doesn't exist or has been removed.</p>
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
        </Card>
      </div>
    );
  }
  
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
              <Button variant="outline" size="sm">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Profile Header */}
        <Card className="overflow-hidden mb-6">
          <div className="h-24 bg-gradient-to-r from-orange-500 to-teal-500"></div>
          <CardContent className="pt-0 pb-6 px-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-12">
              <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                <AvatarImage src={user.profileImage} />
                <AvatarFallback className="text-3xl bg-gradient-to-br from-orange-100 to-teal-100 text-primary font-bold">
                  {user.name?.charAt(0)?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold flex items-center justify-center sm:justify-start gap-2">
                  👤 {user.name}
                </h1>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-teal-500" />
                    {user.city || 'Unknown'}, {user.state || 'India'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-orange-500" />
                    Member since: {formatMemberSince(user.createdAt)}
                  </span>
                </div>
                {stats.rating > 0 && (
                  <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                    <StarRating rating={Math.round(stats.rating)} size="sm" />
                    <span className="text-sm font-medium">{stats.rating}</span>
                    <span className="text-sm text-muted-foreground">({stats.reviews} reviews)</span>
                  </div>
                )}
              </div>
              {/* Online Status - Optional placeholder */}
              <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                🟢 Active
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatsCard icon={RefreshCw} label="Swaps Completed" value={stats.swaps} color="orange" />
          <StatsCard icon={Package} label="Active Listings" value={stats.listings} color="teal" />
          <StatsCard icon={Star} label="Rating" value={stats.rating > 0 ? `${stats.rating}/5` : 'N/A'} color="purple" />
          <StatsCard icon={MessageSquare} label="Reviews" value={stats.reviews} color="blue" />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">
              <User className="h-4 w-4 mr-1 hidden sm:inline" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="listings" className="text-xs sm:text-sm">
              <Package className="h-4 w-4 mr-1 hidden sm:inline" />
              Listings
            </TabsTrigger>
            <TabsTrigger value="swaps" className="text-xs sm:text-sm">
              <RefreshCw className="h-4 w-4 mr-1 hidden sm:inline" />
              Swaps
            </TabsTrigger>
            <TabsTrigger value="reviews" className="text-xs sm:text-sm">
              <Star className="h-4 w-4 mr-1 hidden sm:inline" />
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <User className="h-5 w-5 text-primary" />
                  About {user.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {user.bio ? (
                  <div>
                    <Label className="text-muted-foreground text-sm">Bio</Label>
                    <p className="mt-1">{user.bio}</p>
                  </div>
                ) : (
                  <p className="text-muted-foreground italic">No bio added yet.</p>
                )}
                
                <Separator />
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground text-sm">Location</Label>
                    <p className="mt-1 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-teal-500" />
                      {user.city || 'Unknown'}, {user.state || 'India'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-sm">Member Since</Label>
                    <p className="mt-1 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-orange-500" />
                      {formatMemberSince(user.createdAt)}
                    </p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-amber-800">Privacy Notice</p>
                      <p className="text-sm text-amber-700">
                        For safety, we don't display phone numbers, email addresses, or exact locations.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Package className="h-5 w-5 text-teal-500" />
                  Items Listed by {user.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {items.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {items.map((item) => (
                      <ItemCard key={item.id} item={item} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="font-medium text-lg">No Listings Yet</h3>
                    <p className="text-muted-foreground">This user hasn't listed any items yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Swaps Tab */}
          <TabsContent value="swaps">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-lg">
                    <RefreshCw className="h-5 w-5 text-orange-500" />
                    Recent Swaps
                  </span>
                  <Badge variant="outline" className="text-orange-600 border-orange-200">
                    {stats.swaps} Completed
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {swaps.filter(s => s.status === 'completed').length > 0 ? (
                  <div className="space-y-4">
                    {swaps.filter(s => s.status === 'completed').map((swap) => (
                      <SwapCard key={swap.id} swap={swap} userId={userId} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <RefreshCw className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="font-medium text-lg">No Completed Swaps</h3>
                    <p className="text-muted-foreground">This user hasn't completed any swaps yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-lg">
                    <Star className="h-5 w-5 text-yellow-500" />
                    User Reviews
                  </span>
                  <div className="flex items-center gap-3">
                    {stats.rating > 0 && (
                      <div className="flex items-center gap-2">
                        <StarRating rating={Math.round(stats.rating)} size="sm" />
                        <span className="font-bold">{stats.rating}</span>
                      </div>
                    )}
                    {canReview && !isOwnProfile && (
                      <Button 
                        size="sm"
                        className="bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                        onClick={() => setReviewModalOpen(true)}
                      >
                        <Star className="h-4 w-4 mr-1" />
                        Write Review
                      </Button>
                    )}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Star className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="font-medium text-lg">No Reviews Yet</h3>
                    <p className="text-muted-foreground">
                      {canReview && !isOwnProfile 
                        ? "Be the first to review this user!" 
                        : "Reviews appear after completed swaps."}
                    </p>
                    {canReview && !isOwnProfile && (
                      <Button 
                        className="mt-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                        onClick={() => setReviewModalOpen(true)}
                      >
                        <Star className="h-4 w-4 mr-2" />
                        Write First Review
                      </Button>
                    )}
                  </div>
                )}
                
                {!canReview && !isOwnProfile && reviews.length === 0 && (
                  <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm text-blue-800 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Only users who have completed a swap with this person can leave a review.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Safety Actions */}
        {!isOwnProfile && currentUser && (
          <Card className="mt-6 border-red-100">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Safety Actions</span>
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => setReportModalOpen(true)}
                  >
                    <Flag className="h-4 w-4 mr-2" />
                    Report User
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-gray-600 border-gray-200 hover:bg-gray-50"
                    onClick={handleBlock}
                  >
                    <Ban className="h-4 w-4 mr-2" />
                    Block User
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Legal Notice */}
        <div className="mt-8 p-4 bg-muted/50 rounded-xl">
          <p className="text-xs text-center text-muted-foreground">
            SwapKaro does not verify user identity or item condition. Please follow{' '}
            <Link href="/safety" className="text-primary hover:underline">Safety Tips</Link>
            {' '}when meeting or shipping.
          </p>
        </div>
      </main>

      {/* Modals */}
      <ReportModal 
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        userId={userId}
        userName={user?.name}
      />
      
      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        userId={userId}
        userName={user?.name}
        onSuccess={async () => {
          // Refresh reviews
          const reviewsData = await api.get(`users/${userId}/reviews`);
          setReviews(reviewsData.reviews || []);
          setStats(prev => ({
            ...prev,
            reviews: reviewsData.reviews?.length || 0,
            rating: reviewsData.reviews?.length > 0
              ? (reviewsData.reviews.reduce((sum, r) => sum + r.rating, 0) / reviewsData.reviews.length).toFixed(1)
              : 0
          }));
        }}
      />

      {/* Footer */}
      <footer className="bg-foreground text-background py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted">© 2024 SwapKaro. Made with ❤️ in India</p>
        </div>
      </footer>
    </div>
  );
}
