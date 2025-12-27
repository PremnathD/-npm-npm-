import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/mongodb';
import { hashPassword, verifyPassword, generateToken, authenticateRequest } from '@/lib/auth';
import { v4 as uuidv4 } from 'uuid';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(data, status = 200) {
  return NextResponse.json(data, { status, headers: corsHeaders });
}

function errorResponse(message, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: corsHeaders });
}

// Safety filter for chat messages
const unsafePatterns = [
  /advance\s*(payment|pay|money)/i,
  /bank\s*(account|transfer|details)/i,
  /upi\s*(id|number)/i,
  /send\s*money/i,
  /western\s*union/i,
  /gift\s*card/i,
  /\b(scam|fraud|cheat)\b/i,
  /personal\s*(loan|credit)/i,
  /whatsapp\s*number/i,
  /call\s*me\s*on/i,
  /\b(abuse|threat|kill|die)\b/i,
  /\b(hate|racist|communal)\b/i,
];

function checkMessageSafety(content) {
  const warnings = [];
  for (const pattern of unsafePatterns) {
    if (pattern.test(content)) {
      warnings.push('potential_unsafe_content');
      break;
    }
  }
  
  // Check for phone numbers
  if (/(\+91|0)?[6-9]\d{9}/.test(content)) {
    warnings.push('phone_number_detected');
  }
  
  // Check for email
  if (/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(content)) {
    warnings.push('email_detected');
  }
  
  return warnings;
}

// View milestone thresholds
const VIEW_MILESTONES = [10, 25, 50, 100, 250, 500, 1000];

// Achievement badges
const BADGES = {
  first_swap: { id: 'first_swap', name: 'First Swap', icon: '🎉', description: 'Completed your first swap' },
  eco_swapper: { id: 'eco_swapper', name: 'Eco Swapper', icon: '🌱', description: 'Completed 5 swaps' },
  super_swapper: { id: 'super_swapper', name: 'Super Swapper', icon: '⭐', description: 'Completed 10 swaps' },
  trusted_swapper: { id: 'trusted_swapper', name: 'Trusted Swapper', icon: '🛡️', description: 'Received 5+ five-star reviews' },
  quick_responder: { id: 'quick_responder', name: 'Quick Responder', icon: '⚡', description: 'Average response time under 1 hour' },
  popular_seller: { id: 'popular_seller', name: 'Popular Seller', icon: '🔥', description: 'Items received 500+ total views' },
};

// Review tags
const REVIEW_TAGS = [
  { id: 'friendly', label: 'Friendly', icon: '😊' },
  { id: 'honest', label: 'Honest', icon: '✅' },
  { id: 'fast_response', label: 'Fast Response', icon: '⚡' },
  { id: 'smooth_swap', label: 'Smooth Swap', icon: '🤝' },
  { id: 'great_experience', label: 'Great Experience', icon: '🌟' },
  { id: 'item_not_as_described', label: 'Item Not As Described', icon: '⚠️', negative: true },
  { id: 'slow_response', label: 'Slow Response', icon: '🐢', negative: true },
];

// Placeholder images based on category
const placeholderImages = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
  home: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop',
  books: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop',
  sports: 'https://images.unsplash.com/photo-1461896836934-59a10b8d2000?w=400&h=300&fit=crop',
  vehicles: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
  toys: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop',
  music: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=300&fit=crop',
  art: 'https://images.unsplash.com/photo-1513519245088-0e12902e35a2?w=400&h=300&fit=crop',
  pets: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
  baby: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=300&fit=crop',
  other: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
};

// Route handlers
export async function GET(request, { params }) {
  const path = params.path || [];
  const pathString = path.join('/');
  const { searchParams } = new URL(request.url);

  try {
    // Health check
    if (pathString === 'health') {
      return jsonResponse({ status: 'ok', timestamp: new Date().toISOString() });
    }

    // Get all items (public feed) - enhanced with featured items first
    if (pathString === 'items') {
      const items = await getCollection('items');
      const category = searchParams.get('category');
      const city = searchParams.get('city');
      const state = searchParams.get('state');
      const condition = searchParams.get('condition');
      const search = searchParams.get('search');
      const offerType = searchParams.get('offerType');
      const sort = searchParams.get('sort') || 'latest';
      const page = parseInt(searchParams.get('page') || '1');
      const limit = parseInt(searchParams.get('limit') || '12');

      let query = { status: 'active' };
      if (category) query.category = category;
      if (city) query.city = city;
      if (state) query.state = state;
      if (condition) query.condition = condition;
      if (offerType) query.offerType = offerType;
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { tags: { $in: [new RegExp(search, 'i')] } }
        ];
      }

      // Sort options - featured items first, then by sort preference
      let sortOption;
      if (sort === 'popular') {
        sortOption = { isFeatured: -1, views: -1, createdAt: -1 };
      } else {
        sortOption = { isFeatured: -1, createdAt: -1 };
      }
      
      const skip = (page - 1) * limit;

      const [itemsList, total] = await Promise.all([
        items.find(query).sort(sortOption).skip(skip).limit(limit).toArray(),
        items.countDocuments(query)
      ]);

      return jsonResponse({
        items: itemsList,
        total,
        page,
        totalPages: Math.ceil(total / limit)
      });
    }

    // Get single item with view tracking and milestone check
    if (pathString.startsWith('items/') && path.length === 2) {
      const itemId = path[1];
      const items = await getCollection('items');
      const item = await items.findOne({ id: itemId });
      if (!item) return errorResponse('Item not found', 404);
      
      // Increment views
      const newViews = (item.views || 0) + 1;
      const updateData = { views: newViews };
      
      // Check for view milestones
      const reachedMilestones = item.viewMilestones || [];
      for (const milestone of VIEW_MILESTONES) {
        if (newViews >= milestone && !reachedMilestones.includes(milestone)) {
          reachedMilestones.push(milestone);
          
          // Create notification for item owner
          const notifications = await getCollection('notifications');
          await notifications.insertOne({
            id: uuidv4(),
            userId: item.userId,
            type: 'view_milestone',
            title: '🎉 Listing Milestone!',
            message: `Your listing "${item.title}" reached ${milestone} views!`,
            itemId: item.id,
            read: false,
            createdAt: new Date()
          });
        }
      }
      updateData.viewMilestones = reachedMilestones;
      
      await items.updateOne({ id: itemId }, { $set: updateData });
      
      // Get owner info
      const users = await getCollection('users');
      const owner = await users.findOne({ id: item.userId }, { projection: { password: 0 } });
      
      // Get save count
      const saveCount = await users.countDocuments({ savedItems: itemId });
      
      return jsonResponse({ ...item, views: newViews, owner, saveCount });
    }

    // Get user profile
    if (pathString.startsWith('users/') && path.length === 2) {
      const userId = path[1];
      const users = await getCollection('users');
      const user = await users.findOne({ id: userId }, { projection: { password: 0 } });
      if (!user) return errorResponse('User not found', 404);
      
      // Get user's items
      const items = await getCollection('items');
      const userItems = await items.find({ userId, status: 'active' }).toArray();
      
      // Calculate response time
      const messages = await getCollection('messages');
      const userMessages = await messages.find({ receiverId: userId }).sort({ createdAt: -1 }).limit(50).toArray();
      let avgResponseTime = null;
      if (userMessages.length > 0) {
        // Simple calculation - this would be more complex in production
        avgResponseTime = user.avgResponseMinutes || null;
      }
      
      return jsonResponse({ 
        ...user, 
        items: userItems, 
        itemCount: userItems.length,
        avgResponseTime,
        badges: user.badges || []
      });
    }

    // Get user's public swaps (for profile page)
    if (pathString.startsWith('users/') && path[2] === 'swaps' && path.length === 3) {
      const userId = path[1];
      const swaps = await getCollection('swaps');
      const userSwaps = await swaps.find({
        $or: [{ requesterId: userId }, { ownerId: userId }],
        status: 'completed'
      }).sort({ updatedAt: -1 }).limit(20).toArray();
      
      // Populate items
      const items = await getCollection('items');
      const enrichedSwaps = await Promise.all(userSwaps.map(async (swap) => {
        const requesterItem = await items.findOne({ id: swap.requesterItemId });
        const ownerItem = await items.findOne({ id: swap.ownerItemId });
        return { ...swap, requesterItem, ownerItem };
      }));
      
      return jsonResponse({ swaps: enrichedSwaps });
    }

    // Get user's reviews (for profile page)
    if (pathString.startsWith('users/') && path[2] === 'reviews' && path.length === 3) {
      const userId = path[1];
      const reviews = await getCollection('reviews');
      const userReviews = await reviews.find({ revieweeId: userId }).sort({ createdAt: -1 }).toArray();
      
      // Get reviewer details
      const users = await getCollection('users');
      const enrichedReviews = await Promise.all(userReviews.map(async (review) => {
        const reviewer = await users.findOne({ id: review.reviewerId }, { projection: { password: 0, email: 0, phone: 0 } });
        return { ...review, reviewer };
      }));
      
      // Check if current user can leave a review
      let canReview = false;
      const auth = await authenticateRequest(request);
      if (auth && auth.userId !== userId) {
        const swaps = await getCollection('swaps');
        const completedSwap = await swaps.findOne({
          $or: [
            { requesterId: auth.userId, ownerId: userId, status: 'completed' },
            { requesterId: userId, ownerId: auth.userId, status: 'completed' }
          ]
        });
        
        if (completedSwap) {
          const existingReview = await reviews.findOne({
            reviewerId: auth.userId,
            revieweeId: userId
          });
          canReview = !existingReview;
        }
      }
      
      return jsonResponse({ reviews: enrichedReviews, canReview, reviewTags: REVIEW_TAGS });
    }

    // Get user analytics/dashboard
    if (pathString === 'analytics') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const items = await getCollection('items');
      const users = await getCollection('users');
      const swaps = await getCollection('swaps');
      
      // Get user's items stats
      const userItems = await items.find({ userId: auth.userId }).toArray();
      const totalViews = userItems.reduce((sum, item) => sum + (item.views || 0), 0);
      const activeListings = userItems.filter(i => i.status === 'active').length;
      
      // Get save count (how many times user's items have been saved)
      const totalSaves = await users.countDocuments({ savedItems: { $in: userItems.map(i => i.id) } });
      
      // Get swap stats
      const userSwaps = await swaps.find({
        $or: [{ requesterId: auth.userId }, { ownerId: auth.userId }]
      }).toArray();
      
      const swapStats = {
        total: userSwaps.length,
        pending: userSwaps.filter(s => s.status === 'pending').length,
        accepted: userSwaps.filter(s => s.status === 'accepted').length,
        completed: userSwaps.filter(s => s.status === 'completed').length,
        rejected: userSwaps.filter(s => s.status === 'rejected').length,
      };
      
      // Get views over time (last 7 days) - simplified
      const viewsData = userItems.map(item => ({
        id: item.id,
        title: item.title,
        views: item.views || 0,
        saves: 0 // Would need separate tracking
      }));
      
      return jsonResponse({
        totalViews,
        totalSaves,
        activeListings,
        swapStats,
        itemsData: viewsData,
        badges: (await users.findOne({ id: auth.userId }))?.badges || []
      });
    }

    // Get current user's profile
    if (pathString === 'me') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const users = await getCollection('users');
      const user = await users.findOne({ id: auth.userId }, { projection: { password: 0 } });
      if (!user) return errorResponse('User not found', 404);
      
      return jsonResponse(user);
    }

    // Get user's items
    if (pathString === 'my-items') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const items = await getCollection('items');
      const userItems = await items.find({ userId: auth.userId }).sort({ createdAt: -1 }).toArray();
      
      return jsonResponse(userItems);
    }

    // Get user's saved/wishlist items
    if (pathString === 'wishlist' || pathString === 'saved') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const users = await getCollection('users');
      const user = await users.findOne({ id: auth.userId });
      const savedItemIds = user?.savedItems || user?.wishlist || [];
      
      const items = await getCollection('items');
      const savedItems = await items.find({ id: { $in: savedItemIds }, status: 'active' }).toArray();
      
      return jsonResponse(savedItems);
    }

    // Get user's swaps
    if (pathString === 'swaps') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const swaps = await getCollection('swaps');
      const userSwaps = await swaps.find({
        $or: [{ requesterId: auth.userId }, { ownerId: auth.userId }]
      }).sort({ createdAt: -1 }).toArray();
      
      // Populate items and users
      const items = await getCollection('items');
      const users = await getCollection('users');
      
      const enrichedSwaps = await Promise.all(userSwaps.map(async (swap) => {
        const requesterItem = await items.findOne({ id: swap.requesterItemId });
        const ownerItem = await items.findOne({ id: swap.ownerItemId });
        const requester = await users.findOne({ id: swap.requesterId }, { projection: { password: 0 } });
        const owner = await users.findOne({ id: swap.ownerId }, { projection: { password: 0 } });
        return { ...swap, requesterItem, ownerItem, requester, owner };
      }));
      
      return jsonResponse(enrichedSwaps);
    }

    // Get messages/chats
    if (pathString === 'chats') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const messages = await getCollection('messages');
      const chats = await messages.aggregate([
        { $match: { $or: [{ senderId: auth.userId }, { receiverId: auth.userId }] } },
        { $sort: { createdAt: -1 } },
        {
          $group: {
            _id: {
              $cond: [
                { $eq: ['$senderId', auth.userId] },
                '$receiverId',
                '$senderId'
              ]
            },
            lastMessage: { $first: '$$ROOT' },
            unreadCount: {
              $sum: {
                $cond: [
                  { $and: [{ $eq: ['$receiverId', auth.userId] }, { $eq: ['$read', false] }] },
                  1,
                  0
                ]
              }
            }
          }
        }
      ]).toArray();
      
      // Get user details for each chat
      const users = await getCollection('users');
      const enrichedChats = await Promise.all(chats.map(async (chat) => {
        const otherUser = await users.findOne({ id: chat._id }, { projection: { password: 0 } });
        return { ...chat, otherUser };
      }));
      
      return jsonResponse(enrichedChats);
    }

    // Get messages with specific user
    if (pathString.startsWith('messages/') && path.length === 2) {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const otherUserId = path[1];
      const messages = await getCollection('messages');
      const chatMessages = await messages.find({
        $or: [
          { senderId: auth.userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: auth.userId }
        ]
      }).sort({ createdAt: 1 }).toArray();
      
      // Mark as read
      await messages.updateMany(
        { senderId: otherUserId, receiverId: auth.userId, read: false },
        { $set: { read: true } }
      );
      
      return jsonResponse(chatMessages);
    }

    // Get notifications
    if (pathString === 'notifications') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const notifications = await getCollection('notifications');
      const userNotifications = await notifications.find({ userId: auth.userId })
        .sort({ createdAt: -1 }).limit(50).toArray();
      
      return jsonResponse(userNotifications);
    }

    // Get disputes
    if (pathString === 'disputes') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const disputes = await getCollection('disputes');
      const userDisputes = await disputes.find({
        $or: [{ reporterId: auth.userId }, { reportedUserId: auth.userId }]
      }).sort({ createdAt: -1 }).toArray();
      
      return jsonResponse(userDisputes);
    }

    // Get categories stats
    if (pathString === 'categories') {
      const items = await getCollection('items');
      const stats = await items.aggregate([
        { $match: { status: 'active' } },
        { $group: { _id: '$category', count: { $sum: 1 } } }
      ]).toArray();
      
      return jsonResponse(stats);
    }

    // Get available badges
    if (pathString === 'badges') {
      return jsonResponse(Object.values(BADGES));
    }

    // Get review tags
    if (pathString === 'review-tags') {
      return jsonResponse(REVIEW_TAGS);
    }

    // Admin: Get all users
    if (pathString === 'admin/users') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);
      
      const allUsers = await users.find({}, { projection: { password: 0 } }).toArray();
      return jsonResponse(allUsers);
    }

    // Admin: Get all items
    if (pathString === 'admin/items') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);
      
      const items = await getCollection('items');
      const allItems = await items.find({}).sort({ createdAt: -1 }).toArray();
      return jsonResponse(allItems);
    }

    // Admin: Get reports
    if (pathString === 'admin/reports') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);
      
      const reports = await getCollection('reports');
      const allReports = await reports.find({}).sort({ createdAt: -1 }).toArray();
      return jsonResponse(allReports);
    }

    // Admin: Get disputes
    if (pathString === 'admin/disputes') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);
      
      const disputes = await getCollection('disputes');
      const allDisputes = await disputes.find({}).sort({ createdAt: -1 }).toArray();
      return jsonResponse(allDisputes);
    }

    return errorResponse('Not found', 404);
  } catch (error) {
    console.error('GET Error:', error);
    return errorResponse('Internal server error', 500);
  }
}

export async function POST(request, { params }) {
  const path = params.path || [];
  const pathString = path.join('/');

  try {
    const body = await request.json().catch(() => ({}));

    // Register
    if (pathString === 'auth/register') {
      const { email, password, name } = body;
      if (!email || !password || !name) {
        return errorResponse('Email, password, and name are required');
      }

      const users = await getCollection('users');
      const existingUser = await users.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return errorResponse('Email already registered');
      }

      const hashedPassword = await hashPassword(password);
      const userId = uuidv4();
      const newUser = {
        id: userId,
        email: email.toLowerCase(),
        password: hashedPassword,
        name,
        bio: '',
        city: '',
        state: '',
        phone: '',
        profileImage: '',
        isAdmin: false,
        isBanned: false,
        wishlist: [],
        savedItems: [],
        blockedUsers: [],
        badges: [],
        language: 'en',
        avgResponseMinutes: null,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await users.insertOne(newUser);
      const token = generateToken({ id: userId, email: newUser.email });
      const { password: _, ...userWithoutPassword } = newUser;

      return jsonResponse({ user: userWithoutPassword, token }, 201);
    }

    // Login
    if (pathString === 'auth/login') {
      const { email, password } = body;
      if (!email || !password) {
        return errorResponse('Email and password are required');
      }

      const users = await getCollection('users');
      const user = await users.findOne({ email: email.toLowerCase() });
      if (!user) {
        return errorResponse('Invalid credentials', 401);
      }

      if (user.isBanned) {
        return errorResponse('Account suspended. Contact support.', 403);
      }

      const isValid = await verifyPassword(password, user.password);
      if (!isValid) {
        return errorResponse('Invalid credentials', 401);
      }

      const token = generateToken({ id: user.id, email: user.email });
      const { password: _, ...userWithoutPassword } = user;

      return jsonResponse({ user: userWithoutPassword, token });
    }

    // Create item with offer type support
    if (pathString === 'items') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { title, description, category, condition, city, state, tags, images, offerType, cashAmount } = body;
      if (!title || !description || !category || !condition || !city || !state) {
        return errorResponse('All fields are required');
      }

      // Validate offer type
      const validOfferType = offerType === 'swap_cash' ? 'swap_cash' : 'swap';
      if (validOfferType === 'swap_cash' && (!cashAmount || cashAmount < 0)) {
        return errorResponse('Cash amount is required for SWAP+CASH offers');
      }

      const itemImages = images?.length > 0 ? images : [placeholderImages[category] || placeholderImages.other];

      const items = await getCollection('items');
      const itemId = uuidv4();
      
      // Set expiry date (30 days from now)
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);
      
      const newItem = {
        id: itemId,
        userId: auth.userId,
        title,
        description,
        category,
        condition,
        city,
        state,
        tags: tags || [],
        images: itemImages,
        offerType: validOfferType,
        cashAmount: validOfferType === 'swap_cash' ? parseInt(cashAmount) : null,
        status: 'active',
        views: 0,
        viewMilestones: [],
        isFeatured: false,
        featuredUntil: null,
        expiresAt,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await items.insertOne(newItem);
      return jsonResponse(newItem, 201);
    }

    // Toggle save/wishlist
    if (pathString === 'wishlist' || pathString === 'save') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { itemId } = body;
      if (!itemId) return errorResponse('Item ID required');

      const users = await getCollection('users');
      const user = await users.findOne({ id: auth.userId });
      const savedItems = user?.savedItems || user?.wishlist || [];
      
      const isInSaved = savedItems.includes(itemId);
      if (isInSaved) {
        await users.updateOne({ id: auth.userId }, { 
          $pull: { savedItems: itemId, wishlist: itemId } 
        });
      } else {
        await users.updateOne({ id: auth.userId }, { 
          $addToSet: { savedItems: itemId, wishlist: itemId } 
        });
      }

      return jsonResponse({ added: !isInSaved });
    }

    // Create swap request with offer type
    if (pathString === 'swaps') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { ownerItemId, requesterItemId, message, offerType, cashAmount } = body;
      if (!ownerItemId || !requesterItemId) {
        return errorResponse('Both items are required');
      }

      const items = await getCollection('items');
      const ownerItem = await items.findOne({ id: ownerItemId });
      const requesterItem = await items.findOne({ id: requesterItemId });

      if (!ownerItem || !requesterItem) {
        return errorResponse('Items not found', 404);
      }

      if (ownerItem.userId === auth.userId) {
        return errorResponse('Cannot swap with your own item');
      }

      if (requesterItem.userId !== auth.userId) {
        return errorResponse('You can only offer your own items');
      }

      // Check for existing pending swap
      const swaps = await getCollection('swaps');
      const existingSwap = await swaps.findOne({
        ownerItemId,
        requesterItemId,
        status: { $in: ['pending', 'counter_offered'] }
      });

      if (existingSwap) {
        return errorResponse('Swap request already exists');
      }

      // Validate offer type
      const validOfferType = offerType === 'swap_cash' ? 'swap_cash' : 'swap';

      const swapId = uuidv4();
      const newSwap = {
        id: swapId,
        requesterId: auth.userId,
        ownerId: ownerItem.userId,
        requesterItemId,
        ownerItemId,
        message: message || '',
        offerType: validOfferType,
        cashAmount: validOfferType === 'swap_cash' ? parseInt(cashAmount) || 0 : null,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await swaps.insertOne(newSwap);

      // Create notification
      const notifications = await getCollection('notifications');
      const users = await getCollection('users');
      const requester = await users.findOne({ id: auth.userId });
      
      await notifications.insertOne({
        id: uuidv4(),
        userId: ownerItem.userId,
        type: 'swap_request',
        title: '🔄 New Swap Request!',
        message: `${requester?.name || 'Someone'} wants to ${validOfferType === 'swap_cash' ? `swap + ₹${cashAmount}` : 'swap'} for your ${ownerItem.title}`,
        swapId,
        read: false,
        createdAt: new Date()
      });

      return jsonResponse(newSwap, 201);
    }

    // Send message with safety filtering
    if (pathString === 'messages') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { receiverId, content, isQuickReply } = body;
      if (!receiverId || !content) {
        return errorResponse('Receiver and content are required');
      }

      // Check if blocked
      const users = await getCollection('users');
      const receiver = await users.findOne({ id: receiverId });
      if (receiver?.blockedUsers?.includes(auth.userId)) {
        return errorResponse('Cannot message this user');
      }

      // Check message safety
      const safetyWarnings = checkMessageSafety(content);

      const messages = await getCollection('messages');
      const messageId = uuidv4();
      const newMessage = {
        id: messageId,
        senderId: auth.userId,
        receiverId,
        content,
        isQuickReply: isQuickReply || false,
        safetyWarnings,
        read: false,
        createdAt: new Date()
      };

      await messages.insertOne(newMessage);

      // Update sender's response time tracking
      const lastReceivedMessage = await messages.findOne({
        senderId: receiverId,
        receiverId: auth.userId
      }, { sort: { createdAt: -1 } });

      if (lastReceivedMessage) {
        const responseTime = (new Date() - new Date(lastReceivedMessage.createdAt)) / 1000 / 60; // minutes
        const sender = await users.findOne({ id: auth.userId });
        const currentAvg = sender?.avgResponseMinutes || responseTime;
        const newAvg = Math.round((currentAvg + responseTime) / 2);
        await users.updateOne({ id: auth.userId }, { $set: { avgResponseMinutes: newAvg } });
      }

      // Create notification
      const notifications = await getCollection('notifications');
      const sender = await users.findOne({ id: auth.userId });
      
      await notifications.insertOne({
        id: uuidv4(),
        userId: receiverId,
        type: 'new_message',
        title: '💬 New Message',
        message: `${sender?.name || 'Someone'} sent you a message`,
        senderId: auth.userId,
        read: false,
        createdAt: new Date()
      });

      return jsonResponse({ ...newMessage, safetyWarnings }, 201);
    }

    // Report user/item
    if (pathString === 'reports') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { type, targetId, reason, details } = body;
      if (!type || !targetId || !reason) {
        return errorResponse('Type, target, and reason are required');
      }

      const reports = await getCollection('reports');
      const reportId = uuidv4();
      const newReport = {
        id: reportId,
        reporterId: auth.userId,
        type, // 'user' or 'item'
        targetId,
        reason,
        details: details || '',
        status: 'pending',
        createdAt: new Date()
      };

      await reports.insertOne(newReport);
      return jsonResponse({ message: 'Report submitted' }, 201);
    }

    // Create dispute
    if (pathString === 'disputes') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { swapId, reportedUserId, issueType, description } = body;
      if (!swapId || !reportedUserId || !issueType) {
        return errorResponse('Swap ID, reported user, and issue type are required');
      }

      const validIssueTypes = [
        'item_not_as_described',
        'user_ghosted',
        'unsafe_behaviour',
        'fraud_attempt',
        'other'
      ];

      if (!validIssueTypes.includes(issueType)) {
        return errorResponse('Invalid issue type');
      }

      const disputes = await getCollection('disputes');
      const disputeId = uuidv4();
      const newDispute = {
        id: disputeId,
        reporterId: auth.userId,
        reportedUserId,
        swapId,
        issueType,
        description: description || '',
        status: 'open',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await disputes.insertOne(newDispute);

      // Notify admin
      const notifications = await getCollection('notifications');
      const users = await getCollection('users');
      const admins = await users.find({ isAdmin: true }).toArray();
      
      for (const admin of admins) {
        await notifications.insertOne({
          id: uuidv4(),
          userId: admin.id,
          type: 'new_dispute',
          title: '⚠️ New Dispute',
          message: `A new dispute has been filed: ${issueType}`,
          disputeId,
          read: false,
          createdAt: new Date()
        });
      }

      return jsonResponse(newDispute, 201);
    }

    // Block user
    if (pathString === 'block') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { userId } = body;
      if (!userId) return errorResponse('User ID required');

      const users = await getCollection('users');
      await users.updateOne(
        { id: auth.userId },
        { $addToSet: { blockedUsers: userId } }
      );

      return jsonResponse({ message: 'User blocked' });
    }

    // Create review with tags
    if (pathString === 'reviews') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { userId, rating, comment, tags } = body;
      if (!userId || !rating || !comment) {
        return errorResponse('User ID, rating, and comment are required');
      }

      if (userId === auth.userId) {
        return errorResponse('Cannot review yourself');
      }

      // Check if there's a completed swap between users
      const swaps = await getCollection('swaps');
      const completedSwap = await swaps.findOne({
        $or: [
          { requesterId: auth.userId, ownerId: userId, status: 'completed' },
          { requesterId: userId, ownerId: auth.userId, status: 'completed' }
        ]
      });

      if (!completedSwap) {
        return errorResponse('You can only review users after completing a swap with them');
      }

      // Check if already reviewed
      const reviews = await getCollection('reviews');
      const existingReview = await reviews.findOne({
        reviewerId: auth.userId,
        revieweeId: userId
      });

      if (existingReview) {
        return errorResponse('You have already reviewed this user');
      }

      // Get swap item name for context
      const items = await getCollection('items');
      const swapItemId = completedSwap.requesterId === auth.userId 
        ? completedSwap.requesterItemId 
        : completedSwap.ownerItemId;
      const swapItem = await items.findOne({ id: swapItemId });

      // Validate tags
      const validTagIds = REVIEW_TAGS.map(t => t.id);
      const validatedTags = (tags || []).filter(t => validTagIds.includes(t));

      const reviewId = uuidv4();
      const newReview = {
        id: reviewId,
        reviewerId: auth.userId,
        revieweeId: userId,
        swapId: completedSwap.id,
        swapItem: swapItem?.title || 'Unknown Item',
        rating: Math.min(5, Math.max(1, parseInt(rating))),
        comment,
        tags: validatedTags,
        createdAt: new Date()
      };

      await reviews.insertOne(newReview);

      // Check and award badges
      const users = await getCollection('users');
      const reviewee = await users.findOne({ id: userId });
      const allReviews = await reviews.find({ revieweeId: userId }).toArray();
      const fiveStarCount = allReviews.filter(r => r.rating === 5).length;
      
      const newBadges = [...(reviewee?.badges || [])];
      if (fiveStarCount >= 5 && !newBadges.includes('trusted_swapper')) {
        newBadges.push('trusted_swapper');
        await users.updateOne({ id: userId }, { $set: { badges: newBadges } });
        
        // Notify user of new badge
        const notifications = await getCollection('notifications');
        await notifications.insertOne({
          id: uuidv4(),
          userId: userId,
          type: 'new_badge',
          title: '🏆 New Badge Earned!',
          message: 'You earned the Trusted Swapper badge!',
          badgeId: 'trusted_swapper',
          read: false,
          createdAt: new Date()
        });
      }

      // Create notification for the reviewed user
      const notifications = await getCollection('notifications');
      await notifications.insertOne({
        id: uuidv4(),
        userId: userId,
        type: 'new_review',
        title: '⭐ New Review',
        message: `Someone left you a ${rating}-star review!`,
        reviewId,
        read: false,
        createdAt: new Date()
      });

      return jsonResponse(newReview, 201);
    }

    // Boost/Feature listing
    if (pathString === 'boost') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { itemId, days } = body;
      if (!itemId) return errorResponse('Item ID required');

      const items = await getCollection('items');
      const item = await items.findOne({ id: itemId });

      if (!item) return errorResponse('Item not found', 404);
      if (item.userId !== auth.userId) return errorResponse('Forbidden', 403);

      const boostDays = parseInt(days) || 7;
      const featuredUntil = new Date();
      featuredUntil.setDate(featuredUntil.getDate() + boostDays);

      await items.updateOne(
        { id: itemId },
        { $set: { isFeatured: true, featuredUntil, updatedAt: new Date() } }
      );

      // In production, this would integrate with payment
      return jsonResponse({ 
        message: 'Listing boosted', 
        featuredUntil,
        note: 'Payment integration coming soon'
      });
    }

    // Renew listing
    if (pathString === 'renew') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { itemId } = body;
      if (!itemId) return errorResponse('Item ID required');

      const items = await getCollection('items');
      const item = await items.findOne({ id: itemId });

      if (!item) return errorResponse('Item not found', 404);
      if (item.userId !== auth.userId) return errorResponse('Forbidden', 403);

      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);

      await items.updateOne(
        { id: itemId },
        { $set: { expiresAt, status: 'active', updatedAt: new Date() } }
      );

      return jsonResponse({ message: 'Listing renewed', expiresAt });
    }

    // Mark notifications as read
    if (pathString === 'notifications/read') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const notifications = await getCollection('notifications');
      await notifications.updateMany(
        { userId: auth.userId, read: false },
        { $set: { read: true } }
      );

      return jsonResponse({ message: 'Notifications marked as read' });
    }

    // AI suggestion for listing
    if (pathString === 'ai/suggest') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { title, category, condition } = body;
      
      // Generate AI suggestions (simplified - would use LLM in production)
      const suggestions = {
        suggestedTitle: title ? `${title} – ${condition === 'new' ? 'Brand New' : condition === 'like_new' ? 'Excellent Condition' : 'Good Condition'}` : '',
        suggestedDescription: `Looking to swap this ${category || 'item'}. ${condition === 'new' ? 'Brand new, never used.' : condition === 'like_new' ? 'Used only a few times, in excellent condition.' : 'Well maintained and fully functional.'} Open to interesting swap offers!`,
        suggestedTags: category ? [category, condition, 'swap', 'trade', 'exchange'] : []
      };

      return jsonResponse(suggestions);
    }

    // Update language preference
    if (pathString === 'language') {
      const auth = await authenticateRequest(request);
      if (!auth) return errorResponse('Unauthorized', 401);

      const { language } = body;
      const validLanguages = ['en', 'hi', 'ta', 'te', 'kn', 'ml', 'mr', 'bn', 'gu', 'pa'];
      
      if (!validLanguages.includes(language)) {
        return errorResponse('Invalid language');
      }

      const users = await getCollection('users');
      await users.updateOne(
        { id: auth.userId },
        { $set: { language, updatedAt: new Date() } }
      );

      return jsonResponse({ message: 'Language updated', language });
    }

    return errorResponse('Not found', 404);
  } catch (error) {
    console.error('POST Error:', error);
    return errorResponse('Internal server error', 500);
  }
}

export async function PUT(request, { params }) {
  const path = params.path || [];
  const pathString = path.join('/');

  try {
    const auth = await authenticateRequest(request);
    if (!auth) return errorResponse('Unauthorized', 401);

    const body = await request.json().catch(() => ({}));

    // Update profile
    if (pathString === 'me') {
      const { name, bio, city, state, phone, profileImage, language } = body;
      
      const users = await getCollection('users');
      const updateData = { updatedAt: new Date() };
      if (name !== undefined) updateData.name = name;
      if (bio !== undefined) updateData.bio = bio;
      if (city !== undefined) updateData.city = city;
      if (state !== undefined) updateData.state = state;
      if (phone !== undefined) updateData.phone = phone;
      if (profileImage !== undefined) updateData.profileImage = profileImage;
      if (language !== undefined) updateData.language = language;

      await users.updateOne({ id: auth.userId }, { $set: updateData });
      const updatedUser = await users.findOne({ id: auth.userId }, { projection: { password: 0 } });

      return jsonResponse(updatedUser);
    }

    // Update item
    if (pathString.startsWith('items/') && path.length === 2) {
      const itemId = path[1];
      const items = await getCollection('items');
      const item = await items.findOne({ id: itemId });

      if (!item) return errorResponse('Item not found', 404);
      if (item.userId !== auth.userId) return errorResponse('Forbidden', 403);

      const { title, description, category, condition, city, state, tags, images, status, offerType, cashAmount } = body;
      const updateData = { updatedAt: new Date() };
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (category !== undefined) updateData.category = category;
      if (condition !== undefined) updateData.condition = condition;
      if (city !== undefined) updateData.city = city;
      if (state !== undefined) updateData.state = state;
      if (tags !== undefined) updateData.tags = tags;
      if (images !== undefined) updateData.images = images;
      if (status !== undefined) updateData.status = status;
      if (offerType !== undefined) {
        updateData.offerType = offerType === 'swap_cash' ? 'swap_cash' : 'swap';
        updateData.cashAmount = offerType === 'swap_cash' ? parseInt(cashAmount) || 0 : null;
      }

      await items.updateOne({ id: itemId }, { $set: updateData });
      const updatedItem = await items.findOne({ id: itemId });

      return jsonResponse(updatedItem);
    }

    // Update swap status with Accept & Chat
    if (pathString.startsWith('swaps/') && path.length === 2) {
      const swapId = path[1];
      const { status, startChat } = body;

      if (!['accepted', 'rejected', 'cancelled', 'completed'].includes(status)) {
        return errorResponse('Invalid status');
      }

      const swaps = await getCollection('swaps');
      const swap = await swaps.findOne({ id: swapId });

      if (!swap) return errorResponse('Swap not found', 404);
      if (swap.requesterId !== auth.userId && swap.ownerId !== auth.userId) {
        return errorResponse('Forbidden', 403);
      }

      // Validate status transitions
      if (status === 'accepted' || status === 'rejected') {
        if (swap.ownerId !== auth.userId) {
          return errorResponse('Only owner can accept/reject');
        }
      }

      if (status === 'cancelled') {
        if (swap.requesterId !== auth.userId) {
          return errorResponse('Only requester can cancel');
        }
      }

      await swaps.updateOne(
        { id: swapId },
        { $set: { status, updatedAt: new Date() } }
      );

      // If completed, check for badges
      if (status === 'completed') {
        const users = await getCollection('users');
        
        for (const uId of [swap.requesterId, swap.ownerId]) {
          const userSwaps = await swaps.find({
            $or: [{ requesterId: uId }, { ownerId: uId }],
            status: 'completed'
          }).toArray();
          
          const user = await users.findOne({ id: uId });
          const newBadges = [...(user?.badges || [])];
          
          // First swap badge
          if (userSwaps.length >= 1 && !newBadges.includes('first_swap')) {
            newBadges.push('first_swap');
          }
          // Eco swapper (5 swaps)
          if (userSwaps.length >= 5 && !newBadges.includes('eco_swapper')) {
            newBadges.push('eco_swapper');
          }
          // Super swapper (10 swaps)
          if (userSwaps.length >= 10 && !newBadges.includes('super_swapper')) {
            newBadges.push('super_swapper');
          }
          
          if (newBadges.length > (user?.badges?.length || 0)) {
            await users.updateOne({ id: uId }, { $set: { badges: newBadges } });
            
            const notifications = await getCollection('notifications');
            const newBadge = newBadges[newBadges.length - 1];
            await notifications.insertOne({
              id: uuidv4(),
              userId: uId,
              type: 'new_badge',
              title: '🏆 New Badge Earned!',
              message: `You earned the ${BADGES[newBadge]?.name || newBadge} badge!`,
              badgeId: newBadge,
              read: false,
              createdAt: new Date()
            });
          }
        }
      }

      // Create notification
      const notifications = await getCollection('notifications');
      const notifyUserId = swap.requesterId === auth.userId ? swap.ownerId : swap.requesterId;
      const users = await getCollection('users');
      const actor = await users.findOne({ id: auth.userId });
      
      let notifTitle, notifMessage;
      if (status === 'accepted') {
        notifTitle = '✅ Swap Accepted!';
        notifMessage = `${actor?.name || 'Someone'} accepted your swap request!`;
      } else if (status === 'rejected') {
        notifTitle = '❌ Swap Declined';
        notifMessage = `${actor?.name || 'Someone'} declined your swap request`;
      } else if (status === 'completed') {
        notifTitle = '🎉 Swap Completed!';
        notifMessage = 'Your swap has been marked as completed. Don\'t forget to leave a review!';
      } else {
        notifTitle = '📝 Swap Update';
        notifMessage = `Swap request ${status}`;
      }

      await notifications.insertOne({
        id: uuidv4(),
        userId: notifyUserId,
        type: 'swap_update',
        title: notifTitle,
        message: notifMessage,
        swapId,
        read: false,
        createdAt: new Date()
      });

      // If accepted and startChat requested, create initial message
      if (status === 'accepted' && startChat) {
        const messages = await getCollection('messages');
        await messages.insertOne({
          id: uuidv4(),
          senderId: auth.userId,
          receiverId: notifyUserId,
          content: '👋 Hi! I accepted your swap request. Let\'s discuss the details!',
          isQuickReply: false,
          safetyWarnings: [],
          read: false,
          createdAt: new Date()
        });
      }

      const updatedSwap = await swaps.findOne({ id: swapId });
      return jsonResponse(updatedSwap);
    }

    // Admin: Update user (ban/unban)
    if (pathString.startsWith('admin/users/') && path.length === 3) {
      const targetUserId = path[2];
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);

      const { isBanned } = body;
      await users.updateOne(
        { id: targetUserId },
        { $set: { isBanned: !!isBanned, updatedAt: new Date() } }
      );

      return jsonResponse({ message: 'User updated' });
    }

    // Admin: Update item status
    if (pathString.startsWith('admin/items/') && path.length === 3) {
      const targetItemId = path[2];
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);

      const { status } = body;
      const items = await getCollection('items');
      await items.updateOne(
        { id: targetItemId },
        { $set: { status, updatedAt: new Date() } }
      );

      return jsonResponse({ message: 'Item updated' });
    }

    // Admin: Update report
    if (pathString.startsWith('admin/reports/') && path.length === 3) {
      const reportId = path[2];
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);

      const { status } = body;
      const reports = await getCollection('reports');
      await reports.updateOne(
        { id: reportId },
        { $set: { status, updatedAt: new Date() } }
      );

      return jsonResponse({ message: 'Report updated' });
    }

    // Admin: Update dispute
    if (pathString.startsWith('admin/disputes/') && path.length === 3) {
      const disputeId = path[2];
      
      const users = await getCollection('users');
      const adminUser = await users.findOne({ id: auth.userId });
      if (!adminUser?.isAdmin) return errorResponse('Forbidden', 403);

      const { status, resolution } = body;
      const disputes = await getCollection('disputes');
      await disputes.updateOne(
        { id: disputeId },
        { $set: { status, resolution, updatedAt: new Date() } }
      );

      return jsonResponse({ message: 'Dispute updated' });
    }

    return errorResponse('Not found', 404);
  } catch (error) {
    console.error('PUT Error:', error);
    return errorResponse('Internal server error', 500);
  }
}

export async function DELETE(request, { params }) {
  const path = params.path || [];
  const pathString = path.join('/');

  try {
    const auth = await authenticateRequest(request);
    if (!auth) return errorResponse('Unauthorized', 401);

    // Delete item
    if (pathString.startsWith('items/') && path.length === 2) {
      const itemId = path[1];
      const items = await getCollection('items');
      const item = await items.findOne({ id: itemId });

      if (!item) return errorResponse('Item not found', 404);
      if (item.userId !== auth.userId) return errorResponse('Forbidden', 403);

      await items.deleteOne({ id: itemId });
      return jsonResponse({ message: 'Item deleted' });
    }

    // Unblock user
    if (pathString.startsWith('block/') && path.length === 2) {
      const userId = path[1];
      const users = await getCollection('users');
      await users.updateOne(
        { id: auth.userId },
        { $pull: { blockedUsers: userId } }
      );

      return jsonResponse({ message: 'User unblocked' });
    }

    return errorResponse('Not found', 404);
  } catch (error) {
    console.error('DELETE Error:', error);
    return errorResponse('Internal server error', 500);
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}
