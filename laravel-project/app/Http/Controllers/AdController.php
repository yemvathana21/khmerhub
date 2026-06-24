<?php

namespace App\Http\Controllers;

use App\Models\Ad;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdController extends Controller
{
    /**
     * Display a listing of advertisements with advanced search & filters.
     */
    public function index(Request $request)
    {
        $query = Ad::with('user');

        // Filter by Category
        if ($request->has('category') && $request->category !== 'All') {
            $query->where('category', $request->category);
        }

        // Filter by Location
        if ($request->has('location') && $request->location !== 'All') {
            $query->where('location', $request->location);
        }

        // Filter by Price range
        if ($request->has('price_min')) {
            $query->where('price', '>=', (float) $request->price_min);
        }
        if ($request->has('price_max')) {
            $query->where('price', '<=', (float) $request->price_max);
        }

        // Search text matching
        if ($request->has('q') && !empty($request->q)) {
            $search = $request->q;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Sorting by tab state (Popular, Recent, All)
        $tab = $request->get('tab', 'All');
        if ($tab === 'Popular') {
            $query->orderBy('views', 'desc');
        } elseif ($tab === 'Recent') {
            $query->orderBy('created_at', 'desc');
        } else {
            $query->orderBy('id', 'desc');
        }

        // Retrieve Paginated / Loaded items
        $ads = $query->paginate(12);

        // Fetch meta values for sidebars
        $recentAds = Ad::with('user')->orderBy('created_at', 'desc')->take(5)->get();
        $popularAds = Ad::with('user')->orderBy('views', 'desc')->take(5)->get();

        // Count for categories sidebar
        $categoriesCount = Ad::select('category', \DB::raw('count(*) as count'))
            ->groupBy('category')
            ->pluck('count', 'category');

        if ($request->ajax()) {
            return response()->json([
                'ads' => $ads,
                'html' => view('ads.partials.grid', compact('ads'))->render(),
                'hasMore' => $ads->hasMorePages()
            ]);
        }

        return view('ads.index', compact('ads', 'recentAds', 'popularAds', 'categoriesCount', 'tab'));
    }

    /**
     * Store a newly created advertisement.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'location' => 'required|string',
            'price' => 'required|numeric|min:0',
            'price_period' => 'nullable|string',
            'condition' => 'required|in:New,Like New,Used,Fair',
            'description' => 'nullable|string',
            'image_url' => 'nullable|url',
            'phone' => 'required|string',
        ]);

        // Default placeholder fallback or preset
        $imageUrl = $request->input('image_url') ?? 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800&h=600';

        // Auto-link authenticated user or map to anonymous mock account
        $userId = Auth::id() ?? 1; // Fallback to first user as admin/system default

        $ad = Ad::create([
            'title' => $request->title,
            'category' => $request->category,
            'location' => $request->location,
            'price' => $request->price,
            'price_period' => $request->price_period,
            'condition' => $request->condition,
            'description' => $request->description,
            'image_url' => $imageUrl,
            'user_id' => $userId,
            'views' => rand(5, 50), // seed with natural baseline views
        ]);

        // If phone changed, optionally save it back to user profile
        if (Auth::check() && !Auth::user()->phone) {
            Auth::user()->update(['phone' => $request->phone]);
        }

        if ($request->ajax()) {
            return response()->json(['success' => true, 'ad' => $ad]);
        }

        return redirect()->route('ads.index')->with('success', 'Advertisement posted successfully!');
    }

    /**
     * Show a single listing and increment its view counter.
     */
    public function show(Ad $ad)
    {
        $ad->increment('views');
        
        if (request()->ajax()) {
            return response()->json([
                'ad' => $ad->load('user'),
                'timeAgo' => $ad->timeAgo
            ]);
        }

        return view('ads.show', compact('ad'));
    }
}
