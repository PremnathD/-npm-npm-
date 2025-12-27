'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Share2, MessageCircle, Facebook, Instagram, Link2, X } from 'lucide-react';

// WhatsApp icon component
function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export function ShareButton({ title, url, variant = 'outline', size = 'sm', className = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const shareText = `Check out "${title}" on SwapKaro! 🔄`;
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(url);
  
  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
  };
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
      setIsOpen(false);
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };
  
  const handleShare = (platform) => {
    window.open(shareLinks[platform], '_blank', 'width=600,height=400');
    setIsOpen(false);
  };
  
  // Try native share API first on mobile
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: shareText,
          url: url,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setIsOpen(true);
        }
      }
    } else {
      setIsOpen(true);
    }
  };
  
  return (
    <>
      <Button variant={variant} size={size} className={className} onClick={handleNativeShare}>
        <Share2 className="h-4 w-4 mr-2" />
        Share
      </Button>
      
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share2 className="h-5 w-5 text-primary" />
              Share this listing
            </DialogTitle>
            <DialogDescription>
              Share &quot;{title}&quot; with friends and family
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-2 gap-3 mt-4">
            <Button
              variant="outline"
              className="h-16 flex-col gap-2 hover:bg-green-50 hover:border-green-500 hover:text-green-600"
              onClick={() => handleShare('whatsapp')}
            >
              <WhatsAppIcon className="h-6 w-6" />
              <span className="text-xs">WhatsApp</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-2 hover:bg-blue-50 hover:border-blue-500 hover:text-blue-600"
              onClick={() => handleShare('facebook')}
            >
              <Facebook className="h-6 w-6" />
              <span className="text-xs">Facebook</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-2 hover:bg-pink-50 hover:border-pink-500 hover:text-pink-600"
              onClick={() => handleShare('twitter')}
            >
              <X className="h-6 w-6" />
              <span className="text-xs">X (Twitter)</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-2 hover:bg-gray-100"
              onClick={handleCopyLink}
            >
              <Link2 className="h-6 w-6" />
              <span className="text-xs">Copy Link</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ShareProfileButton({ userName, userId, variant = 'outline', size = 'sm' }) {
  const url = typeof window !== 'undefined' 
    ? `${window.location.origin}/user/${userId}`
    : `/user/${userId}`;
    
  return (
    <ShareButton 
      title={`${userName}'s profile`}
      url={url}
      variant={variant}
      size={size}
    />
  );
}
