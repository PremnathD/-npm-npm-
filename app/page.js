'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
  Package, Settings, LogOut, Filter, Eye, Clock,
  CheckCircle, XCircle, Send, Loader2, Trash2, Edit, Star, Users,
  FileText, BarChart3, Ban, ArrowLeftRight, Sparkles, Share2, Copy,
  IndianRupee, TrendingUp, Award, Globe, ChevronLeft, Zap, ThumbsUp,
  ThumbsDown, Flag, AlertCircle, ExternalLink, Camera, ImagePlus, 
  Upload, ZoomIn, ChevronLeftIcon, ChevronRightIcon
} from 'lucide-react';
import { languages, getTranslation, quickReplies, reviewTags, badges as badgeData, disputeTypes, getShareLinks, formatResponseTime, formatExpiry } from '@/lib/translations';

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
  { id: 'electronics', name: 'Electronics', icon: '📱', baseValue: { min: 5000, max: 100000 } },
  { id: 'fashion', name: 'Fashion', icon: '👕', baseValue: { min: 500, max: 25000 } },
  { id: 'home', name: 'Home & Garden', icon: '🏠', baseValue: { min: 1000, max: 50000 } },
  { id: 'books', name: 'Books', icon: '📚', baseValue: { min: 100, max: 5000 } },
  { id: 'sports', name: 'Sports', icon: '⚽', baseValue: { min: 500, max: 30000 } },
  { id: 'vehicles', name: 'Vehicles', icon: '🚗', baseValue: { min: 10000, max: 500000 } },
  { id: 'toys', name: 'Toys & Games', icon: '🎮', baseValue: { min: 500, max: 50000 } },
  { id: 'music', name: 'Music', icon: '🎸', baseValue: { min: 1000, max: 100000 } },
  { id: 'art', name: 'Art', icon: '🎨', baseValue: { min: 500, max: 100000 } },
  { id: 'pets', name: 'Pet Supplies', icon: '🐾', baseValue: { min: 200, max: 10000 } },
  { id: 'baby', name: 'Baby & Kids', icon: '👶', baseValue: { min: 300, max: 20000 } },
  { id: 'other', name: 'Other', icon: '📦', baseValue: { min: 500, max: 50000 } }
];

const conditions = [
  { id: 'new', name: 'Brand New', factor: 1.0 },
  { id: 'like_new', name: 'Like New', factor: 0.85 },
  { id: 'good', name: 'Good', factor: 0.7 },
  { id: 'fair', name: 'Fair', factor: 0.5 },
  { id: 'poor', name: 'For Parts', factor: 0.25 }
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

// Image Upload Component
function ImageUploader({ images, setImages, maxImages = 6 }) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useCallback((node) => node, []);
  
  const handleFileSelect = async (files) => {
    if (!files || files.length === 0) return;
    
    const remainingSlots = maxImages - images.length;
    if (remainingSlots <= 0) {
      toast.error(`Maximum ${maxImages} images allowed`);
      return;
    }
    
    const filesToUpload = Array.from(files).slice(0, remainingSlots);
    
    // Validate files
    const validFiles = filesToUpload.filter(file => {
      if (!['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)) {
        toast.error(`${file.name}: Invalid file type. Use JPG, PNG, or WebP`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name}: File too large (max 5MB)`);
        return false;
      }
      return true;
    });
    
    if (validFiles.length === 0) return;
    
    setUploading(true);
    
    try {
      const formData = new FormData();
      validFiles.forEach(file => formData.append('images', file));
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Upload failed');
      }
      
      setImages([...images, ...data.urls]);
      toast.success(`${data.urls.length} image(s) uploaded!`);
    } catch (error) {
      toast.error(error.message || 'Upload failed — please try again');
    } finally {
      setUploading(false);
    }
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  
  const handleDragLeave = () => setDragOver(false);
  
  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };
  
  const moveImage = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= images.length) return;
    const newImages = [...images];
    const [moved] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, moved);
    setImages(newImages);
  };
  
  return (
    <div className="space-y-3">
      <Label className="flex items-center gap-2">
        <Camera className="h-4 w-4" /> Photos of Your Item
      </Label>
      <p className="text-xs text-muted-foreground">Clear photos help others understand your item and increases swap success.</p>
      
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
          dragOver ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-orange-400 hover:bg-orange-50/50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => document.getElementById('image-upload-input')?.click()}
      >
        <input
          id="image-upload-input"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => handleFileSelect(e.target.files)}
          disabled={uploading || images.length >= maxImages}
        />
        
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
            <p className="text-sm text-muted-foreground">Uploading...</p>
          </div>
        ) : images.length >= maxImages ? (
          <div className="flex flex-col items-center gap-2">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <p className="text-sm text-muted-foreground">Maximum {maxImages} photos added</p>
          </div>
        ) : (\n          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-100 to-teal-100 flex items-center justify-center">
              <ImagePlus className="h-6 w-6 text-orange-600" />
            </div>
            <p className="font-medium text-sm">Upload Photos</p>
            <p className="text-xs text-muted-foreground">
              Drag & drop or click to browse • JPG, PNG, WebP • Max 5MB each
            </p>
            <p className="text-xs text-orange-600">{images.length}/{maxImages} photos added</p>
          </div>
        )}
      </div>
      
      {/* Image Previews */}
      {images.length > 0 ? (
        <div className="grid grid-cols-3 gap-3">
          {images.map((url, index) => (
            <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border bg-gray-100">
              <img src={url} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
              
              {/* Cover badge for first image */}
              {index === 0 && (
                <div className="absolute top-1 left-1 bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
                  Cover
                </div>
              )}
              
              {/* Action buttons */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                {index > 0 && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); moveImage(index, index - 1); }}
                    className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeImage(index); }}
                  className="w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                {index < images.length - 1 && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); moveImage(index, index + 1); }}
                    className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4 text-sm text-muted-foreground">
          No photos yet — add a few to help your listing stand out ✨
        </div>
      )}
    </div>
  );
}

// Image Gallery Component for Item Detail
function ImageGallery({ images, category }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  
  const allImages = images?.length > 0 ? images : [placeholderImages[category] || placeholderImages.default];
  
  const goNext = () => setCurrentIndex((prev) => (prev + 1) % allImages.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  
  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 group">
        <img
          src={allImages[currentIndex]}
          alt="Item"
          className="w-full h-full object-cover cursor-pointer"
          onClick={() => setFullscreen(true)}
        />
        
        {/* Navigation arrows */}
        {allImages.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
        
        {/* Zoom hint */}
        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="h-3 w-3" /> Click to zoom
        </div>
        
        {/* Image counter */}
        {allImages.length > 1 && (
          <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
            {currentIndex + 1} / {allImages.length}
          </div>
        )}
      </div>
      
      {/* Thumbnail strip */}
      {allImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {allImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                currentIndex === index ? 'border-orange-500' : 'border-transparent hover:border-orange-300'
              }`}
            >
              <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
      
      {/* Fullscreen Modal */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setFullscreen(false)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={() => setFullscreen(false)}
          >
            <X className="h-8 w-8" />
          </button>
          
          {allImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
              >
                <ChevronLeft className="h-8 w-8 text-white" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
              >
                <ChevronRight className="h-8 w-8 text-white" />
              </button>
            </>
          )}
          
          <img
            src={allImages[currentIndex]}
            alt="Fullscreen"
            className="max-w-[90vw] max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {currentIndex + 1} / {allImages.length}
          </div>
        </div>
      )}
    </div>
  );
}

// Valuation Helper
function calculateSwapValue(category, condition, userEstimate = null) {
  const cat = categories.find(c => c.id === category) || categories[categories.length - 1];
  const cond = conditions.find(c => c.id === condition) || conditions[2];
  
  let baseMin = cat.baseValue.min;
  let baseMax = cat.baseValue.max;
  
  // Apply condition factor
  let estimatedMin = Math.round(baseMin * cond.factor);
  let estimatedMax = Math.round(baseMax * cond.factor);
  
  // If user provided estimate, blend it
  if (userEstimate && userEstimate > 0) {
    const userVal = parseInt(userEstimate);
    // Weighted average: 40% user, 60% system
    estimatedMin = Math.round((estimatedMin * 0.6) + (userVal * 0.4 * 0.8));
    estimatedMax = Math.round((estimatedMax * 0.6) + (userVal * 0.4 * 1.2));
  }
  
  // Round to nice numbers
  estimatedMin = Math.round(estimatedMin / 100) * 100;
  estimatedMax = Math.round(estimatedMax / 100) * 100;
  
  if (estimatedMin > estimatedMax) {
    [estimatedMin, estimatedMax] = [estimatedMax, estimatedMin];
  }
  
  return { min: estimatedMin, max: estimatedMax };
}

function getMatchQuality(item1Value, item2Value) {
  const avg1 = (item1Value.min + item1Value.max) / 2;
  const avg2 = (item2Value.min + item2Value.max) / 2;
  const diff = Math.abs(avg1 - avg2);
  const percentDiff = diff / Math.max(avg1, avg2);
  
  if (percentDiff <= 0.1) return { quality: 'fair', label: '✨ Fair Swap Match', color: 'text-green-600' };
  if (percentDiff <= 0.25) return { quality: 'close', label: '⚖️ Close Match', color: 'text-blue-600' };
  if (percentDiff <= 0.5) {
    const topUp = Math.round(diff / 100) * 100;
    return { quality: 'topup', label: `💬 Suggested Top-Up: ₹${topUp.toLocaleString('en-IN')}`, color: 'text-orange-600', topUp };
  }
  return { quality: 'low', label: '⚠️ Value Mismatch', color: 'text-red-600' };
}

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
  const swapValue = calculateSwapValue(item.category, item.condition, item.estimatedValue);
  
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 cursor-pointer" onClick={() => onView(item)}>
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={item.title}
          className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {item.isFeatured && (
          <Badge className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-0">
            ⭐ Featured
          </Badge>
        )}
        <Badge className="absolute top-3 right-12 bg-white/90 text-foreground hover:bg-white">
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
        {item.offerType === 'swap_cash' && (
          <Badge className="absolute bottom-3 left-3 bg-teal-500 text-white border-0">
            <IndianRupee className="h-3 w-3 mr-1" /> Swap + Cash
          </Badge>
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
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Eye className="h-4 w-4" />{item.views || 0}</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span>₹{swapValue.min.toLocaleString('en-IN')} – ₹{swapValue.max.toLocaleString('en-IN')}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ShareModal({ isOpen, onClose, item }) {
  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/item/${item?.id}` : '';
  const shareText = `Check this on SwapKaro 👇\n${item?.title}\n${shareUrl}\nSwap. Save. Smile 😄`;
  
  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success('Link copied!');
  };
  
  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" /> Share This Item
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 py-4">
          <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-3 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors">
            <span className="text-xl">📱</span> WhatsApp
          </a>
          <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            <span className="text-xl">📘</span> Facebook
          </a>
          <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-3 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors">
            <span className="text-xl">🐦</span> Twitter
          </a>
          <button onClick={handleCopy} className="flex items-center justify-center gap-2 p-3 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors">
            <Copy className="h-5 w-5" /> Copy Link
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Navbar({ currentUser, onLogin, onLogout, onNavigate, unreadCount, unreadMessages }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-teal-500 rounded-xl flex items-center justify-center">
              <ArrowLeftRight className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-teal-500 bg-clip-text text-transparent">SwapKaro</span>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" onClick={() => onNavigate('home')}><Home className="h-4 w-4 mr-2" />Home</Button>
            <Button variant="ghost" onClick={() => onNavigate('browse')}><Search className="h-4 w-4 mr-2" />Browse</Button>
            {currentUser && (
              <>
                <Button variant="ghost" onClick={() => onNavigate('my-items')}><Package className="h-4 w-4 mr-2" />My Items</Button>
                <Button variant="ghost" onClick={() => onNavigate('swaps')}><RefreshCw className="h-4 w-4 mr-2" />Swaps</Button>
              </>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {currentUser ? (
              <>
                <Button variant="ghost" size="icon" className="relative" onClick={() => onNavigate('notifications')}>
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{unreadCount}</span>
                  )}
                </Button>
                <Button variant="ghost" size="icon" className="relative" onClick={() => onNavigate('messages')}>
                  <MessageCircle className="h-5 w-5" />
                  {unreadMessages > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{unreadMessages}</span>
                  )}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onNavigate('wishlist')}>
                  <Heart className="h-5 w-5" />
                </Button>
                <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white hidden md:flex" onClick={() => onNavigate('create')}>
                  <Plus className="h-4 w-4 mr-2" />Post Item
                </Button>
                <Avatar className="cursor-pointer border-2 border-orange-200" onClick={() => onNavigate('profile')}>
                  <AvatarImage src={currentUser.profileImage} />
                  <AvatarFallback className="bg-orange-100 text-orange-600 font-semibold">
                    {currentUser.name?.charAt(0)?.toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
              </>
            ) : (
              <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={onLogin}>
                Login / Sign Up
              </Button>
            )}
            
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}><Home className="h-4 w-4 mr-2" /> Home</Button>
              <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('browse'); setMobileMenuOpen(false); }}><Search className="h-4 w-4 mr-2" /> Browse</Button>
              {currentUser && (
                <>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('my-items'); setMobileMenuOpen(false); }}><Package className="h-4 w-4 mr-2" /> My Items</Button>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('swaps'); setMobileMenuOpen(false); }}><RefreshCw className="h-4 w-4 mr-2" /> Swaps</Button>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('wishlist'); setMobileMenuOpen(false); }}><Heart className="h-4 w-4 mr-2" /> Wishlist</Button>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('analytics'); setMobileMenuOpen(false); }}><BarChart3 className="h-4 w-4 mr-2" /> Analytics</Button>
                  <Button variant="ghost" className="justify-start" onClick={() => { onNavigate('profile'); setMobileMenuOpen(false); }}><User className="h-4 w-4 mr-2" /> Profile</Button>
                  <Separator className="my-2" />
                  <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white justify-start" onClick={() => { onNavigate('create'); setMobileMenuOpen(false); }}><Plus className="h-4 w-4 mr-2" /> Post Item</Button>
                  <Button variant="ghost" className="justify-start text-red-500" onClick={() => { onLogout(); setMobileMenuOpen(false); }}><LogOut className="h-4 w-4 mr-2" /> Logout</Button>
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
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const endpoint = isLogin ? 'auth/login' : 'auth/register';
      const data = await api.post(endpoint, formData);
      api.setToken(data.token);
      toast.success(isLogin ? 'Welcome back!' : 'Account created!');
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
          <DialogTitle className="text-2xl text-center">{isLogin ? 'Welcome Back!' : 'Join SwapKaro'}</DialogTitle>
          <DialogDescription className="text-center">{isLogin ? 'Login to continue swapping' : 'Create account to start swapping'}</DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required={!isLogin} />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required minLength={6} />
          </div>
          <Button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-teal-500 text-white" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            {isLogin ? 'Login' : 'Create Account'}
          </Button>
        </form>
        
        <div className="text-center mt-4">
          <button type="button" className="text-sm text-muted-foreground hover:text-primary" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CreateItemModal({ isOpen, onClose, onSuccess, currentUser }) {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    title: '', description: '', category: '', condition: '', city: '', state: '',
    tags: '', offerType: 'swap', cashAmount: '', estimatedValue: ''
  });
  const [estimatedSwapValue, setEstimatedSwapValue] = useState(null);
  
  useEffect(() => {
    if (formData.category && formData.condition) {
      const value = calculateSwapValue(formData.category, formData.condition, formData.estimatedValue);
      setEstimatedSwapValue(value);
    }
  }, [formData.category, formData.condition, formData.estimatedValue]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.condition || !formData.city || !formData.state) {
      toast.error('Please fill all required fields');
      return;
    }
    
    // Warn if no images but allow submission
    if (images.length === 0) {
      toast('No photos added. Your listing will use a placeholder image.', { icon: '📷' });
    }
    
    setLoading(true);
    try {
      const itemData = {
        ...formData,
        images: images.length > 0 ? images : [], // Will use placeholder if empty
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        cashAmount: formData.offerType === 'swap_cash' ? parseInt(formData.cashAmount) || 0 : null,
        estimatedValue: formData.estimatedValue ? parseInt(formData.estimatedValue) : null,
      };
      
      const newItem = await api.post('items', itemData);
      toast.success('Item posted successfully!');
      onSuccess(newItem);
      onClose();
      setFormData({ title: '', description: '', category: '', condition: '', city: '', state: '', tags: '', offerType: 'swap', cashAmount: '', estimatedValue: '' });
      setImages([]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  const cities = formData.state ? (majorCities[formData.state] || []) : [];
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Plus className="h-5 w-5" /> Post New Item</DialogTitle>
          <DialogDescription>Share what you want to swap with others</DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Image Upload Section */}
          <ImageUploader images={images} setImages={setImages} maxImages={6} />
          
          <Separator />
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="title">Item Title *</Label>
              <Input id="title" placeholder="e.g., iPhone 12 Pro - Excellent Condition" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.icon} {cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Condition *</Label>
              <Select value={formData.condition} onValueChange={(v) => setFormData({ ...formData, condition: v })}>
                <SelectTrigger><SelectValue placeholder="Select condition" /></SelectTrigger>
                <SelectContent>
                  {conditions.map(cond => (
                    <SelectItem key={cond.id} value={cond.id}>{cond.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>State *</Label>
              <Select value={formData.state} onValueChange={(v) => setFormData({ ...formData, state: v, city: '' })}>
                <SelectTrigger><SelectValue placeholder="Select state" /></SelectTrigger>
                <SelectContent>
                  {indianStates.map(state => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>City *</Label>
              <Select value={formData.city} onValueChange={(v) => setFormData({ ...formData, city: v })} disabled={!formData.state}>
                <SelectTrigger><SelectValue placeholder="Select city" /></SelectTrigger>
                <SelectContent>
                  {cities.map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe your item, what you're looking for in exchange..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input id="tags" placeholder="e.g., apple, iphone, electronics" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="estimatedValue">Estimated Swap Value (Optional)</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="estimatedValue" type="number" placeholder="e.g., 25000" className="pl-9" value={formData.estimatedValue} onChange={(e) => setFormData({ ...formData, estimatedValue: e.target.value })} />
              </div>
              <p className="text-xs text-muted-foreground">Helps us suggest fair swaps & top-ups</p>
            </div>
            
            <div className="space-y-2">
              <Label>Offer Type</Label>
              <Select value={formData.offerType} onValueChange={(v) => setFormData({ ...formData, offerType: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="swap">Swap Only</SelectItem>
                  <SelectItem value="swap_cash">Swap + Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {formData.offerType === 'swap_cash' && (
              <div className="space-y-2">
                <Label htmlFor="cashAmount">Cash Amount (₹)</Label>
                <Input id="cashAmount" type="number" placeholder="e.g., 5000" value={formData.cashAmount} onChange={(e) => setFormData({ ...formData, cashAmount: e.target.value })} />
              </div>
            )}
          </div>
          
          {estimatedSwapValue && (
            <div className="p-4 bg-gradient-to-r from-orange-50 to-teal-50 rounded-lg border border-orange-200">
              <p className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                Estimated Swap Value: ₹{estimatedSwapValue.min.toLocaleString('en-IN')} – ₹{estimatedSwapValue.max.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">This helps match you with fair swap offers</p>
            </div>
          )}
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
              Post Item
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ItemDetailModal({ isOpen, onClose, item, currentUser, onSwapPropose, onShare, wishlist, onWishlist }) {
  const [loading, setLoading] = useState(false);
  const [myItems, setMyItems] = useState([]);
  const [selectedMyItem, setSelectedMyItem] = useState('');
  const [offerType, setOfferType] = useState('swap');
  const [cashAmount, setCashAmount] = useState('');
  const [message, setMessage] = useState('');
  
  useEffect(() => {
    if (isOpen && currentUser) {
      api.get('my-items').then(setMyItems).catch(console.error);
    }
  }, [isOpen, currentUser]);
  
  if (!item) return null;
  
  const imageUrl = item.images?.[0] || placeholderImages[item.category] || placeholderImages.default;
  const categoryInfo = categories.find(c => c.id === item.category);
  const conditionInfo = conditions.find(c => c.id === item.condition);
  const swapValue = calculateSwapValue(item.category, item.condition, item.estimatedValue);
  const isOwner = currentUser?.id === item.userId;
  const isWishlisted = wishlist?.includes(item.id);
  
  const handlePropose = async () => {
    if (!selectedMyItem) {
      toast.error('Please select an item to offer');
      return;
    }
    setLoading(true);
    try {
      await onSwapPropose(item.id, selectedMyItem, offerType, cashAmount, message);
      onClose();
    } finally {
      setLoading(false);
    }
  };
  
  // Calculate match quality if user selected their item
  let matchInfo = null;
  if (selectedMyItem) {
    const myItem = myItems.find(i => i.id === selectedMyItem);
    if (myItem) {
      const myItemValue = calculateSwapValue(myItem.category, myItem.condition, myItem.estimatedValue);
      matchInfo = getMatchQuality(swapValue, myItemValue);
    }
  }
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <img src={imageUrl} alt={item.title} className="w-full h-64 object-cover rounded-lg" />
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" onClick={() => onShare(item)} className="flex-1">
                <Share2 className="h-4 w-4 mr-2" /> Share
              </Button>
              {currentUser && !isOwner && (
                <Button variant="outline" size="sm" onClick={() => onWishlist(item.id)} className={`flex-1 ${isWishlisted ? 'text-red-500' : ''}`}>
                  <Heart className={`h-4 w-4 mr-2 ${isWishlisted ? 'fill-current' : ''}`} /> {isWishlisted ? 'Saved' : 'Save'}
                </Button>
              )}
            </div>
          </div>
          
          <div>
            <div className="flex items-start justify-between">
              <div>
                {item.isFeatured && <Badge className="mb-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-0">⭐ Featured</Badge>}
                <h2 className="text-2xl font-bold">{item.title}</h2>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge variant="secondary">{categoryInfo?.icon} {categoryInfo?.name}</Badge>
              <Badge variant="outline">{conditionInfo?.name}</Badge>
              {item.offerType === 'swap_cash' && (
                <Badge className="bg-teal-500 text-white border-0"><IndianRupee className="h-3 w-3 mr-1" /> +₹{item.cashAmount?.toLocaleString('en-IN')}</Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2 mt-4 text-muted-foreground">
              <MapPin className="h-4 w-4" /> {item.city}, {item.state}
            </div>
            
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Eye className="h-4 w-4" /> {item.views || 0} views</span>
              <span className="flex items-center gap-1"><Heart className="h-4 w-4" /> {item.saveCount || 0} saves</span>
            </div>
            
            <div className="mt-4 p-3 bg-gradient-to-r from-orange-50 to-teal-50 rounded-lg">
              <p className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                Estimated Swap Value: ₹{swapValue.min.toLocaleString('en-IN')} – ₹{swapValue.max.toLocaleString('en-IN')}
              </p>
            </div>
            
            {item.description && (
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            )}
            
            {item.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {item.tags.map((tag, i) => (
                  <Badge key={i} variant="outline" className="text-xs">#{tag}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {currentUser && !isOwner && (
          <div className="mt-6 pt-6 border-t">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><RefreshCw className="h-5 w-5" /> Propose a Swap</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Select Your Item to Offer</Label>
                <Select value={selectedMyItem} onValueChange={setSelectedMyItem}>
                  <SelectTrigger><SelectValue placeholder="Choose one of your items" /></SelectTrigger>
                  <SelectContent>
                    {myItems.filter(i => i.status === 'active').map(myItem => (
                      <SelectItem key={myItem.id} value={myItem.id}>{myItem.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {matchInfo && (
                <div className={`p-3 rounded-lg bg-gray-50 ${matchInfo.color}`}>
                  <p className="font-medium">{matchInfo.label}</p>
                  {matchInfo.quality === 'topup' && (
                    <p className="text-xs text-muted-foreground mt-1">Consider adding cash to balance the swap</p>
                  )}
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Offer Type</Label>
                  <Select value={offerType} onValueChange={setOfferType}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="swap">Swap Only</SelectItem>
                      <SelectItem value="swap_cash">Swap + Cash</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {offerType === 'swap_cash' && (
                  <div className="space-y-2">
                    <Label>Cash Amount (₹)</Label>
                    <Input type="number" placeholder="e.g., 5000" value={cashAmount} onChange={(e) => setCashAmount(e.target.value)} />
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <Label>Message (Optional)</Label>
                <Textarea placeholder="Hi! I'd love to swap..." value={message} onChange={(e) => setMessage(e.target.value)} rows={2} />
              </div>
              
              <Button className="w-full bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={handlePropose} disabled={loading || !selectedMyItem}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ArrowLeftRight className="h-4 w-4 mr-2" />}
                Send Swap Request
              </Button>
            </div>
          </div>
        )}
        
        {!currentUser && (
          <div className="mt-6 pt-6 border-t text-center">
            <p className="text-muted-foreground mb-3">Login to propose a swap</p>
            <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={onClose}>Login to Continue</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ReviewModal({ isOpen, onClose, swap, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async () => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    setLoading(true);
    try {
      await onSubmit(swap.id, rating, selectedTags, reviewText);
      onClose();
    } finally {
      setLoading(false);
    }
  };
  
  const toggleTag = (tagId) => {
    setSelectedTags(prev => prev.includes(tagId) ? prev.filter(t => t !== tagId) : [...prev, tagId]);
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Star className="h-5 w-5 text-yellow-500" /> Leave a Review</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-3">How was your swap experience?</p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} onClick={() => setRating(star)} className="focus:outline-none">
                  <Star className={`h-8 w-8 transition-colors ${star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <Label className="mb-2 block">Select Tags</Label>
            <div className="flex flex-wrap gap-2">
              {reviewTags.map(tag => (
                <button key={tag.id} onClick={() => toggleTag(tag.id)} className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${selectedTags.includes(tag.id) ? (tag.negative ? 'bg-red-100 border-red-300 text-red-700' : 'bg-green-100 border-green-300 text-green-700') : 'bg-gray-50 border-gray-200'}`}>
                  {tag.icon} {tag.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="reviewText">Your Review (Optional)</Label>
            <Textarea id="reviewText" placeholder="Share your experience..." value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows={3} />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={handleSubmit} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Submit Review
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DisputeModal({ isOpen, onClose, swap, onSubmit }) {
  const [issueType, setIssueType] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async () => {
    if (!issueType) {
      toast.error('Please select an issue type');
      return;
    }
    setLoading(true);
    try {
      await onSubmit(swap?.id, issueType, details);
      toast.success('Dispute submitted successfully');
      onClose();
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600"><AlertTriangle className="h-5 w-5" /> Report Issue</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Issue Type</Label>
            <Select value={issueType} onValueChange={setIssueType}>
              <SelectTrigger><SelectValue placeholder="Select issue type" /></SelectTrigger>
              <SelectContent>
                {disputeTypes.map(type => (
                  <SelectItem key={type.id} value={type.id}>{type.icon} {type.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="details">Details</Label>
            <Textarea id="details" placeholder="Please describe the issue..." value={details} onChange={(e) => setDetails(e.target.value)} rows={4} />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" onClick={handleSubmit} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Flag className="h-4 w-4 mr-2" />}
            Submit Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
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
  
  const handleQuickReply = (text) => {
    setNewMessage(text);
  };
  
  return (
    <div className="flex flex-col h-[70vh] bg-white rounded-lg border">
      <div className="flex items-center gap-3 p-4 border-b bg-gray-50">
        <Button variant="ghost" size="icon" onClick={onBack}><ChevronLeft className="h-5 w-5" /></Button>
        <Avatar>
          <AvatarImage src={otherUser?.profileImage} />
          <AvatarFallback className="bg-orange-100 text-orange-600">{otherUser?.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{otherUser?.name}</p>
          <p className="text-xs text-muted-foreground">{otherUser?.city}, {otherUser?.state}</p>
        </div>
      </div>
      
      <ScrollArea className="flex-1 p-4">
        {loading ? (
          <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-orange-500" /></div>
        ) : messages?.length ? (
          <div className="space-y-3">
            {messages.map((msg) => {
              const isOwn = msg.senderId !== otherUser.id;
              return (
                <div key={msg.id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl ${isOwn ? 'bg-gradient-to-r from-orange-500 to-teal-500 text-white rounded-br-md' : 'bg-gray-100 rounded-bl-md'}`}>
                    {msg.safetyWarnings?.length > 0 && (
                      <div className="text-xs mb-1 flex items-center gap-1 opacity-75"><AlertTriangle className="h-3 w-3" /> Safety warning</div>
                    )}
                    <p>{msg.content}</p>
                    <p className={`text-xs mt-1 ${isOwn ? 'text-white/70' : 'text-muted-foreground'}`}>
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
      
      <div className="p-3 border-t bg-gray-50">
        <div className="flex flex-wrap gap-2 mb-3">
          {quickReplies.slice(0, 4).map(qr => (
            <button key={qr.id} onClick={() => handleQuickReply(qr.text)} className="px-3 py-1 text-xs bg-white border rounded-full hover:bg-gray-100 transition-colors">
              {qr.text}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Input placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} className="flex-1" />
          <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={handleSend} disabled={sending || !newMessage.trim()}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}

function HeroSection({ onBrowse, onLogin, isLoggedIn }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-teal-50 py-20 md:py-32">
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="mb-6 px-4 py-2 text-sm bg-gradient-to-r from-teal-500 to-teal-600 text-white border-0">🇮🇳 India's First P2P Swap Platform</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Swap What You Have,<br />
            <span className="bg-gradient-to-r from-orange-500 to-teal-500 bg-clip-text text-transparent">Get What You Need</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Exchange items you don't need for things you want. No money involved - just pure barter. Safe, easy, and totally free!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-teal-500 text-white text-lg px-8" onClick={onBrowse}>
              <Search className="h-5 w-5 mr-2" /> Start Browsing
            </Button>
            {!isLoggedIn && (
              <Button size="lg" variant="outline" className="text-lg px-8" onClick={onLogin}>Create Free Account</Button>
            )}
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-muted-foreground">
            <div className="flex items-center gap-2"><Shield className="h-5 w-5 text-teal-500" /><span>Verified Users</span></div>
            <div className="flex items-center gap-2"><MapPin className="h-5 w-5 text-orange-500" /><span>Pan India</span></div>
            <div className="flex items-center gap-2"><RefreshCw className="h-5 w-5 text-teal-500" /><span>10K+ Swaps</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategorySection({ onCategoryClick }) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Browse by Category</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {categories.map(cat => (
            <button key={cat.id} onClick={() => onCategoryClick(cat.id)} className="flex flex-col items-center p-4 rounded-xl hover:bg-gradient-to-br hover:from-orange-50 hover:to-teal-50 transition-all border hover:border-orange-200 hover:shadow-md">
              <span className="text-3xl mb-2">{cat.icon}</span>
              <span className="text-sm font-medium text-center">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-teal-500 rounded-xl flex items-center justify-center">
                <ArrowLeftRight className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">SwapKaro</span>
            </div>
            <p className="text-gray-400">India's trusted peer-to-peer swap marketplace.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/how-it-works" className="hover:text-white">How it Works</a></li>
              <li><a href="/" className="hover:text-white">Browse Items</a></li>
              <li><a href="/safety" className="hover:text-white">Safety Tips</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/legal" className="hover:text-white">Terms of Service</a></li>
              <li><a href="/legal" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="/legal" className="hover:text-white">Community Guidelines</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/legal" className="hover:text-white">FAQ</a></li>
              <li><a href="/legal" className="hover:text-white">Contact Us</a></li>
              <li><a href="/safety" className="hover:text-white">Trust & Safety</a></li>
            </ul>
          </div>
        </div>
        <Separator className="my-8 bg-gray-700" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© 2024 SwapKaro. Made with ❤️ in India</p>
          <p className="flex items-center gap-2"><Shield className="h-4 w-4" /> 100% Free • No Hidden Charges</p>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function SwapKaroApp() {
  const [currentView, setCurrentView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [createItemModalOpen, setCreateItemModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemDetailModalOpen, setItemDetailModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareItem, setShareItem] = useState(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewSwap, setReviewSwap] = useState(null);
  const [disputeModalOpen, setDisputeModalOpen] = useState(false);
  const [disputeSwap, setDisputeSwap] = useState(null);
  
  const [items, setItems] = useState([]);
  const [myItems, setMyItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [conditionFilter, setConditionFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('en');
  
  useEffect(() => {
    const initApp = async () => {
      const token = api.getToken();
      if (token) {
        try {
          const user = await api.get('me');
          setCurrentUser(user);
          setWishlist(user.savedItems || user.wishlist || []);
          if (user.language) setLanguage(user.language);
        } catch (error) {
          api.clearToken();
        }
      }
      await fetchItems();
      setLoading(false);
    };
    initApp();
  }, []);
  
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
  
  const fetchUserData = useCallback(async () => {
    if (!currentUser) return;
    try {
      const [myItemsData, wishlistData, swapsData, chatsData, notificationsData, analyticsData] = await Promise.all([
        api.get('my-items').catch(() => []),
        api.get('wishlist').catch(() => []),
        api.get('swaps').catch(() => []),
        api.get('chats').catch(() => []),
        api.get('notifications').catch(() => []),
        api.get('analytics').catch(() => null),
      ]);
      setMyItems(myItemsData || []);
      setWishlistItems(wishlistData || []);
      setSwaps(swapsData || []);
      setChats(chatsData || []);
      setNotifications(notificationsData || []);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    }
  }, [currentUser]);
  
  useEffect(() => {
    if (currentUser) fetchUserData();
  }, [currentUser, fetchUserData]);
  
  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'create') {
      if (currentUser) {
        setCreateItemModalOpen(true);
      } else {
        setAuthModalOpen(true);
      }
    }
    if (view === 'browse') fetchItems();
    if (view === 'messages') setSelectedChatUser(null);
  };
  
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
    setWishlist(user.savedItems || user.wishlist || []);
  };
  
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
    toast.success('Item posted successfully!');
  };
  
  const handleSwapPropose = async (itemId, myItemId, offerType, cashAmount, message) => {
    try {
      await api.post('swaps', { ownerItemId: itemId, requesterItemId: myItemId, offerType, cashAmount: parseInt(cashAmount) || 0, message });
      toast.success('Swap request sent!');
      fetchUserData();
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  const handleUpdateSwap = async (swapId, status, startChat = false) => {
    try {
      await api.put(`swaps/${swapId}`, { status, startChat });
      toast.success(`Swap ${status}`);
      fetchUserData();
    } catch (error) {
      toast.error(error.message);
    }
  };
  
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
  
  const handleShare = (item) => {
    setShareItem(item);
    setShareModalOpen(true);
  };
  
  const handleReview = async (swapId, rating, tags, text) => {
    try {
      const swap = swaps.find(s => s.id === swapId);
      const revieweeId = swap.requesterId === currentUser.id ? swap.ownerId : swap.requesterId;
      await api.post(`users/${revieweeId}/reviews`, { swapId, rating, tags, reviewText: text });
      toast.success('Review submitted!');
      fetchUserData();
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  const handleDispute = async (swapId, issueType, details) => {
    try {
      await api.post('disputes', { swapId, type: issueType, details });
      toast.success('Dispute submitted');
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  const handleCategoryClick = (category) => {
    setCategoryFilter(category);
    setCurrentView('browse');
    fetchItems({ category });
  };
  
  const handleSearch = () => {
    fetchItems({ search: searchQuery });
  };
  
  const handleLanguageChange = async (lang) => {
    setLanguage(lang);
    if (currentUser) {
      try {
        await api.post('language', { language: lang });
      } catch (error) {
        console.error('Failed to save language:', error);
      }
    }
  };
  
  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = chats.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  const t = getTranslation(language);
  
  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <HeroSection onBrowse={() => handleNavigate('browse')} onLogin={handleLogin} isLoggedIn={!!currentUser} />
            <CategorySection onCategoryClick={handleCategoryClick} />
            <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold">Latest Items</h2>
                  <Button variant="ghost" onClick={() => handleNavigate('browse')}>View All <ChevronRight className="h-4 w-4 ml-1" /></Button>
                </div>
                {loading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => <LoadingCard key={i} />)}
                  </div>
                ) : items.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.slice(0, 8).map((item) => (
                      <ItemCard key={item.id} item={item} onView={handleViewItem} onWishlist={handleWishlistToggle} isWishlisted={wishlist.includes(item.id)} currentUser={currentUser} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-medium">No items yet</h3>
                    <p className="text-muted-foreground mb-4">Be the first to post an item!</p>
                    <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={() => handleNavigate('create')}>
                      <Plus className="h-4 w-4 mr-2" /> Post First Item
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
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1 flex gap-2">
                  <Input placeholder="Search items..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSearch()} className="flex-1" />
                  <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={handleSearch}><Search className="h-4 w-4" /></Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Select value={categoryFilter || 'all'} onValueChange={(v) => { setCategoryFilter(v === 'all' ? '' : v); fetchItems({ category: v === 'all' ? '' : v }); }}>
                    <SelectTrigger className="w-[140px]"><SelectValue placeholder="Category" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map(cat => <SelectItem key={cat.id} value={cat.id}>{cat.icon} {cat.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Select value={conditionFilter || 'all'} onValueChange={(v) => { setConditionFilter(v === 'all' ? '' : v); fetchItems({ condition: v === 'all' ? '' : v }); }}>
                    <SelectTrigger className="w-[140px]"><SelectValue placeholder="Condition" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Conditions</SelectItem>
                      {conditions.map(cond => <SelectItem key={cond.id} value={cond.id}>{cond.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {items.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {items.map((item) => (
                    <ItemCard key={item.id} item={item} onView={handleViewItem} onWishlist={handleWishlistToggle} isWishlisted={wishlist.includes(item.id)} currentUser={currentUser} />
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
      
      case 'my-items':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">My Items</h2>
                <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={() => setCreateItemModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" /> Post New Item
                </Button>
              </div>
              {myItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {myItems.map((item) => (
                    <ItemCard key={item.id} item={item} onView={handleViewItem} onWishlist={handleWishlistToggle} isWishlisted={false} currentUser={currentUser} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No items listed</h3>
                  <p className="text-muted-foreground mb-4">Post your first item to start swapping!</p>
                  <Button className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={() => setCreateItemModalOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" /> Post Item
                  </Button>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'swaps':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold mb-8">My Swaps</h2>
              {swaps.length > 0 ? (
                <div className="space-y-4">
                  {swaps.map((swap) => {
                    const isRequester = swap.requesterId === currentUser?.id;
                    const otherUser = isRequester ? swap.owner : swap.requester;
                    const myItem = isRequester ? swap.requesterItem : swap.ownerItem;
                    const theirItem = isRequester ? swap.ownerItem : swap.requesterItem;
                    
                    return (
                      <Card key={swap.id} className="p-4">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="text-center">
                              <img src={myItem?.images?.[0] || placeholderImages[myItem?.category] || placeholderImages.default} alt={myItem?.title} className="w-20 h-20 object-cover rounded-lg" />
                              <p className="text-xs mt-1 text-muted-foreground">Your item</p>
                            </div>
                            <ArrowLeftRight className="h-6 w-6 text-muted-foreground" />
                            <div className="text-center">
                              <img src={theirItem?.images?.[0] || placeholderImages[theirItem?.category] || placeholderImages.default} alt={theirItem?.title} className="w-20 h-20 object-cover rounded-lg" />
                              <p className="text-xs mt-1 text-muted-foreground">Their item</p>
                            </div>
                            <div className="flex-1 ml-4">
                              <p className="font-medium">Swap with {otherUser?.name}</p>
                              <p className="text-sm text-muted-foreground">{myItem?.title} ↔ {theirItem?.title}</p>
                              {swap.offerType === 'swap_cash' && swap.cashAmount > 0 && (
                                <Badge className="mt-1 bg-teal-100 text-teal-700"><IndianRupee className="h-3 w-3 mr-1" /> +₹{swap.cashAmount?.toLocaleString('en-IN')}</Badge>
                              )}
                              <Badge variant={swap.status === 'completed' ? 'default' : swap.status === 'accepted' ? 'secondary' : swap.status === 'rejected' ? 'destructive' : 'outline'} className="mt-2">
                                {swap.status.charAt(0).toUpperCase() + swap.status.slice(1)}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {swap.status === 'pending' && !isRequester && (
                              <>
                                <Button size="sm" className="bg-gradient-to-r from-orange-500 to-teal-500 text-white" onClick={() => handleUpdateSwap(swap.id, 'accepted', true)}>
                                  <CheckCircle className="h-4 w-4 mr-1" /> Accept & Chat
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => handleUpdateSwap(swap.id, 'rejected')}>
                                  <XCircle className="h-4 w-4 mr-1" /> Decline
                                </Button>
                              </>
                            )}
                            {swap.status === 'pending' && isRequester && (
                              <Button size="sm" variant="outline" onClick={() => handleUpdateSwap(swap.id, 'cancelled')}>Cancel</Button>
                            )}
                            {swap.status === 'accepted' && (
                              <>
                                <Button size="sm" onClick={() => handleSelectChat(otherUser)}><MessageCircle className="h-4 w-4 mr-1" /> Chat</Button>
                                <Button size="sm" className="bg-green-500 text-white hover:bg-green-600" onClick={() => handleUpdateSwap(swap.id, 'completed')}>
                                  <CheckCircle className="h-4 w-4 mr-1" /> Complete
                                </Button>
                              </>
                            )}
                            {swap.status === 'completed' && (
                              <>
                                <Button size="sm" variant="outline" onClick={() => { setReviewSwap(swap); setReviewModalOpen(true); }}>
                                  <Star className="h-4 w-4 mr-1" /> Review
                                </Button>
                                <Button size="sm" variant="ghost" className="text-red-500" onClick={() => { setDisputeSwap(swap); setDisputeModalOpen(true); }}>
                                  <Flag className="h-4 w-4 mr-1" /> Report
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <RefreshCw className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No swaps yet</h3>
                  <p className="text-muted-foreground">Browse items and propose a swap!</p>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'messages':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4 max-w-3xl">
              <h2 className="text-2xl font-bold mb-6">Messages</h2>
              {selectedChatUser ? (
                <ChatWindow otherUser={selectedChatUser} messages={messages} onSend={handleSendMessage} onBack={() => setSelectedChatUser(null)} loading={false} />
              ) : chats.length > 0 ? (
                <div className="space-y-2">
                  {chats.map((chat) => (
                    <button key={chat._id} className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors text-left border" onClick={() => handleSelectChat(chat.otherUser)}>
                      <Avatar>
                        <AvatarImage src={chat.otherUser?.profileImage} />
                        <AvatarFallback className="bg-orange-100 text-orange-600">{chat.otherUser?.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium">{chat.otherUser?.name}</p>
                          <span className="text-xs text-muted-foreground">{new Date(chat.lastMessage?.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{chat.lastMessage?.content}</p>
                      </div>
                      {chat.unreadCount > 0 && <Badge className="bg-orange-500">{chat.unreadCount}</Badge>}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <MessageCircle className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No messages yet</h3>
                  <p className="text-muted-foreground">Start a conversation by proposing a swap</p>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'wishlist':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold mb-8">Saved Items</h2>
              {wishlistItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {wishlistItems.map((item) => (
                    <ItemCard key={item.id} item={item} onView={handleViewItem} onWishlist={handleWishlistToggle} isWishlisted={true} currentUser={currentUser} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Heart className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No saved items</h3>
                  <p className="text-muted-foreground">Save items you like while browsing</p>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'notifications':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4 max-w-2xl">
              <h2 className="text-2xl font-bold mb-6">Notifications</h2>
              {notifications.length > 0 ? (
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <Card key={notif.id} className={`p-4 ${!notif.read ? 'bg-orange-50 border-orange-200' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-teal-100 flex items-center justify-center">
                          {notif.type === 'swap_request' ? <RefreshCw className="h-5 w-5 text-orange-600" /> :
                           notif.type === 'view_milestone' ? <Eye className="h-5 w-5 text-teal-600" /> :
                           notif.type === 'new_badge' ? <Award className="h-5 w-5 text-yellow-600" /> :
                           <Bell className="h-5 w-5 text-gray-600" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{notif.title}</p>
                          <p className="text-sm text-muted-foreground">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{new Date(notif.createdAt).toLocaleString()}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No notifications</h3>
                </div>
              )}
            </div>
          </section>
        );
      
      case 'analytics':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold mb-8">Analytics Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <Card className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center"><Eye className="h-6 w-6 text-blue-600" /></div>
                    <div><p className="text-2xl font-bold">{analytics?.totalViews || 0}</p><p className="text-sm text-muted-foreground">Total Views</p></div>
                  </div>
                </Card>
                <Card className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center"><Heart className="h-6 w-6 text-red-600" /></div>
                    <div><p className="text-2xl font-bold">{analytics?.totalSaves || 0}</p><p className="text-sm text-muted-foreground">Total Saves</p></div>
                  </div>
                </Card>
                <Card className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center"><Package className="h-6 w-6 text-green-600" /></div>
                    <div><p className="text-2xl font-bold">{analytics?.activeListings || 0}</p><p className="text-sm text-muted-foreground">Active Listings</p></div>
                  </div>
                </Card>
                <Card className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center"><RefreshCw className="h-6 w-6 text-purple-600" /></div>
                    <div><p className="text-2xl font-bold">{analytics?.swapStats?.completed || 0}</p><p className="text-sm text-muted-foreground">Swaps Completed</p></div>
                  </div>
                </Card>
              </div>
              {analytics?.badges?.length > 0 && (
                <Card className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2"><Award className="h-5 w-5" /> Your Badges</h3>
                  <div className="flex flex-wrap gap-3">
                    {analytics.badges.map(badgeId => {
                      const badge = badgeData[badgeId];
                      return badge ? (
                        <div key={badgeId} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-50 to-teal-50 rounded-full border">
                          <span className="text-2xl">{badge.icon}</span>
                          <span className="font-medium">{badge.name}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </Card>
              )}
            </div>
          </section>
        );
      
      case 'profile':
        return (
          <section className="py-8">
            <div className="container mx-auto px-4 max-w-4xl">
              <Card className="p-6">
                <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                  <Avatar className="w-24 h-24 border-4 border-orange-200">
                    <AvatarImage src={currentUser?.profileImage} />
                    <AvatarFallback className="bg-orange-100 text-orange-600 text-3xl">{currentUser?.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold">{currentUser?.name}</h2>
                    <p className="text-muted-foreground flex items-center gap-2 justify-center md:justify-start">
                      <MapPin className="h-4 w-4" /> {currentUser?.city || 'Not set'}, {currentUser?.state || 'Not set'}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Member since {new Date(currentUser?.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="md:ml-auto flex gap-2">
                    <Select value={language} onValueChange={handleLanguageChange}>
                      <SelectTrigger className="w-[140px]"><Globe className="h-4 w-4 mr-2" /><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {languages.map(lang => <SelectItem key={lang.code} value={lang.code}>{lang.nativeName}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Button variant="outline" className="text-red-500" onClick={handleLogout}><LogOut className="h-4 w-4 mr-2" /> Logout</Button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center mb-6">
                  <div className="p-4 bg-gray-50 rounded-lg"><p className="text-2xl font-bold">{myItems.length}</p><p className="text-sm text-muted-foreground">Listings</p></div>
                  <div className="p-4 bg-gray-50 rounded-lg"><p className="text-2xl font-bold">{swaps.filter(s => s.status === 'completed').length}</p><p className="text-sm text-muted-foreground">Swaps</p></div>
                  <div className="p-4 bg-gray-50 rounded-lg"><p className="text-2xl font-bold">{currentUser?.badges?.length || 0}</p><p className="text-sm text-muted-foreground">Badges</p></div>
                </div>
                {currentUser?.badges?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">Badges</h3>
                    <div className="flex flex-wrap gap-2">
                      {currentUser.badges.map(badgeId => {
                        const badge = badgeData[badgeId];
                        return badge ? <Badge key={badgeId} className="px-3 py-1">{badge.icon} {badge.name}</Badge> : null;
                      })}
                    </div>
                  </div>
                )}
                <Separator className="my-6" />
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => handleNavigate('analytics')}><BarChart3 className="h-4 w-4 mr-2" /> View Analytics</Button>
                  <Button variant="outline" onClick={() => handleNavigate('my-items')}><Package className="h-4 w-4 mr-2" /> My Items</Button>
                </div>
              </Card>
            </div>
          </section>
        );
      
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar currentUser={currentUser} onLogin={handleLogin} onLogout={handleLogout} onNavigate={handleNavigate} unreadCount={unreadNotifications} unreadMessages={unreadMessages} />
      
      <main>{renderContent()}</main>
      
      <Footer />
      
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} onSuccess={handleAuthSuccess} />
      <CreateItemModal isOpen={createItemModalOpen} onClose={() => setCreateItemModalOpen(false)} onSuccess={handleItemCreated} currentUser={currentUser} />
      <ItemDetailModal isOpen={itemDetailModalOpen} onClose={() => setItemDetailModalOpen(false)} item={selectedItem} currentUser={currentUser} onSwapPropose={handleSwapPropose} onShare={handleShare} wishlist={wishlist} onWishlist={handleWishlistToggle} />
      <ShareModal isOpen={shareModalOpen} onClose={() => setShareModalOpen(false)} item={shareItem} />
      <ReviewModal isOpen={reviewModalOpen} onClose={() => setReviewModalOpen(false)} swap={reviewSwap} onSubmit={handleReview} />
      <DisputeModal isOpen={disputeModalOpen} onClose={() => setDisputeModalOpen(false)} swap={disputeSwap} onSubmit={handleDispute} />
    </div>
  );
}
