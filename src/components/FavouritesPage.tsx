import React from 'react';
import { ArrowLeft, Heart } from 'lucide-react';
import { Prompt } from '../App';
import { IMAGE_URLS } from '../config/images';
import ImageWithFallback from './ImageWithFallback';

interface FavouritesPageProps {
  onBack: () => void;
  onPromptSelect: (prompt: Prompt) => void;
  favourites: string[];
  onFavouriteToggle: (promptId: string) => void;
}

const FavouritesPage: React.FC<FavouritesPageProps> = ({
  onBack,
  onPromptSelect,
  favourites,
  onFavouriteToggle,
}) => {
  // Mock data for prompts (same as HomePage) - 10 items per category using centralized image URLs
  const mockPrompts: Prompt[] = [
    // New Category (10 items)
    {
      id: 'new-1',
      title: 'Modern Minimalist',
      image: IMAGE_URLS.modernMinimalist,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Modern minimalist design with clean lines, neutral colors, and spacious layout. Focus on simplicity and elegance.',
    },
    {
      id: 'new-2',
      title: 'Abstract Art',
      image: IMAGE_URLS.abstractArt,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Abstract art composition with vibrant colors, geometric shapes, and dynamic movement. Contemporary artistic style.',
    },
    {
      id: 'new-3',
      title: 'Tech Innovation',
      image: IMAGE_URLS.techInnovation,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Technology innovation scene with futuristic elements, digital interfaces, and cutting-edge design concepts.',
    },
    {
      id: 'new-4',
      title: 'Urban Architecture',
      image: IMAGE_URLS.urbanArchitecture,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Urban architecture with modern buildings, city skyline, and contemporary design elements.',
    },
    {
      id: 'new-5',
      title: 'Nature Harmony',
      image: IMAGE_URLS.natureHarmony,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Nature harmony scene with organic elements, natural lighting, and peaceful atmosphere.',
    },
    {
      id: 'new-6',
      title: 'Creative Workshop',
      image: IMAGE_URLS.creativeWorkshop,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Creative workshop environment with artistic tools, inspiration boards, and creative energy.',
    },
    {
      id: 'new-7',
      title: 'Digital Art',
      image: IMAGE_URLS.digitalArt,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Digital art creation with pixel-perfect details, vibrant colors, and modern digital aesthetics.',
    },
    {
      id: 'new-8',
      title: 'Fashion Forward',
      image: IMAGE_URLS.fashionForward,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Fashion forward design with avant-garde styling, bold colors, and innovative fashion concepts.',
    },
    {
      id: 'new-9',
      title: 'Innovation Lab',
      image: IMAGE_URLS.innovationLab,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Innovation laboratory with scientific equipment, research environment, and breakthrough discoveries.',
    },
    {
      id: 'new-10',
      title: 'Future Vision',
      image: IMAGE_URLS.futureVision,
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Future vision with advanced technology, holographic displays, and next-generation innovations.',
    },

    // Trending Category (10 items)
    {
      id: 'trending-1',
      title: 'Viral Style',
      image: IMAGE_URLS.viralStyle,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      instagramLink: 'https://instagram.com/royalprompts',
      promptText: 'Viral style with trending aesthetics, popular design elements, and social media appeal.',
    },
    {
      id: 'trending-2',
      title: 'Instagram Aesthetic',
      image: IMAGE_URLS.instagramAesthetic,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Instagram aesthetic with curated colors, perfect composition, and social media optimization.',
    },
    {
      id: 'trending-3',
      title: 'TikTok Trend',
      image: IMAGE_URLS.tiktokTrend,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'TikTok trending style with dynamic movement, engaging content, and viral potential.',
    },
    {
      id: 'trending-4',
      title: 'Modern Lifestyle',
      image: IMAGE_URLS.modernLifestyle,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Modern lifestyle with contemporary living, stylish interiors, and current trends.',
    },
    {
      id: 'trending-5',
      title: 'Street Fashion',
      image: IMAGE_URLS.streetFashion,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Street fashion with urban style, casual elegance, and current fashion trends.',
    },
    {
      id: 'trending-6',
      title: 'Digital Nomad',
      image: IMAGE_URLS.digitalNomad,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Digital nomad lifestyle with remote work setup, travel elements, and modern work culture.',
    },
    {
      id: 'trending-7',
      title: 'Wellness Trend',
      image: IMAGE_URLS.wellnessTrend,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Wellness trend with healthy lifestyle, mindfulness, and self-care aesthetics.',
    },
    {
      id: 'trending-8',
      title: 'Eco Friendly',
      image: IMAGE_URLS.ecoFriendly,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Eco-friendly design with sustainable materials, green living, and environmental consciousness.',
    },
    {
      id: 'trending-9',
      title: 'Minimalist Trend',
      image: IMAGE_URLS.minimalistTrend,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Minimalist trend with clean design, simple aesthetics, and decluttered lifestyle.',
    },
    {
      id: 'trending-10',
      title: 'Bold Colors',
      image: IMAGE_URLS.boldColors,
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Bold colors trend with vibrant palettes, striking contrasts, and eye-catching design.',
    },

    // Cinematic Category (10 items)
    {
      id: 'cinematic-1',
      title: 'Cinematic Portrait',
      image: IMAGE_URLS.cinematicPortrait,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      instagramLink: 'https://instagram.com/royalprompts',
      promptText: 'Cinematic portrait with dramatic lighting, shallow depth of field, and moody atmosphere. Use golden hour lighting, professional camera settings, and high-end photography style.',
    },
    {
      id: 'cinematic-2',
      title: 'Action Sequence',
      image: IMAGE_URLS.actionSequence,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Action sequence with dynamic movement, intense lighting, and Hollywood blockbuster style.',
    },
    {
      id: 'cinematic-3',
      title: 'Film Noir',
      image: IMAGE_URLS.filmNoir,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Film noir style with dramatic shadows, high contrast, and mysterious atmosphere.',
    },
    {
      id: 'cinematic-4',
      title: 'Sci-Fi Scene',
      image: IMAGE_URLS.sciFiScene,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Science fiction scene with futuristic elements, advanced technology, and otherworldly atmosphere.',
    },
    {
      id: 'cinematic-5',
      title: 'Romantic Drama',
      image: IMAGE_URLS.romanticDrama,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Romantic drama with soft lighting, emotional atmosphere, and intimate storytelling.',
    },
    {
      id: 'cinematic-6',
      title: 'Thriller Moment',
      image: IMAGE_URLS.thrillerMoment,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Thriller moment with suspenseful lighting, tension, and dramatic composition.',
    },
    {
      id: 'cinematic-7',
      title: 'Epic Battle',
      image: IMAGE_URLS.epicBattle,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Epic battle scene with grand scale, dramatic lighting, and heroic composition.',
    },
    {
      id: 'cinematic-8',
      title: 'Mystery Scene',
      image: IMAGE_URLS.mysteryScene,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Mystery scene with enigmatic atmosphere, subtle lighting, and intriguing elements.',
    },
    {
      id: 'cinematic-9',
      title: 'Comedy Moment',
      image: IMAGE_URLS.comedyMoment,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Comedy moment with bright lighting, cheerful atmosphere, and humorous composition.',
    },
    {
      id: 'cinematic-10',
      title: 'Horror Scene',
      image: IMAGE_URLS.horrorScene,
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Horror scene with dark atmosphere, eerie lighting, and spine-chilling elements.',
    },

    // Portrait Category (10 items)
    {
      id: 'portrait-1',
      title: 'Professional Headshot',
      image: IMAGE_URLS.professionalHeadshot,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Professional headshot with clean background, corporate style, business attire, neutral lighting, high resolution, LinkedIn profile quality.',
    },
    {
      id: 'portrait-2',
      title: 'Creative Portrait',
      image: IMAGE_URLS.creativePortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Creative portrait with artistic lighting, unique composition, and expressive character.',
    },
    {
      id: 'portrait-3',
      title: 'Fashion Portrait',
      image: IMAGE_URLS.fashionPortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Fashion portrait with stylish clothing, runway lighting, and editorial quality.',
    },
    {
      id: 'portrait-4',
      title: 'Casual Portrait',
      image: IMAGE_URLS.casualPortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Casual portrait with natural lighting, relaxed pose, and everyday authenticity.',
    },
    {
      id: 'portrait-5',
      title: 'Artistic Portrait',
      image: IMAGE_URLS.artisticPortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Artistic portrait with creative lighting, unique angles, and artistic expression.',
    },
    {
      id: 'portrait-6',
      title: 'Corporate Portrait',
      image: IMAGE_URLS.corporatePortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Corporate portrait with professional attire, business environment, and executive quality.',
    },
    {
      id: 'portrait-7',
      title: 'Lifestyle Portrait',
      image: IMAGE_URLS.lifestylePortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Lifestyle portrait with natural setting, authentic moments, and storytelling elements.',
    },
    {
      id: 'portrait-8',
      title: 'Studio Portrait',
      image: IMAGE_URLS.studioPortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Studio portrait with controlled lighting, professional setup, and polished results.',
    },
    {
      id: 'portrait-9',
      title: 'Environmental Portrait',
      image: IMAGE_URLS.environmentalPortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Environmental portrait with meaningful background, context, and storytelling.',
    },
    {
      id: 'portrait-10',
      title: 'Character Portrait',
      image: IMAGE_URLS.characterPortrait,
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Character portrait with personality expression, unique features, and individual character.',
    },

    // B-Day Category (10 items)
    {
      id: 'bday-1',
      title: 'Birthday Celebration',
      image: IMAGE_URLS.birthdayCelebration,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      instagramLink: 'https://instagram.com/royalprompts',
      promptText: 'Birthday celebration scene with colorful balloons, confetti, cake, party decorations, festive atmosphere, warm lighting, joyful mood.',
    },
    {
      id: 'bday-2',
      title: 'Party Decorations',
      image: IMAGE_URLS.partyDecorations,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Party decorations with streamers, balloons, banners, and festive party atmosphere.',
    },
    {
      id: 'bday-3',
      title: 'Birthday Cake',
      image: IMAGE_URLS.birthdayCake,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday cake with candles, frosting, decorations, and celebratory presentation.',
    },
    {
      id: 'bday-4',
      title: 'Gift Giving',
      image: IMAGE_URLS.giftGiving,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Gift giving moment with wrapped presents, ribbons, and joyful anticipation.',
    },
    {
      id: 'bday-5',
      title: 'Birthday Wishes',
      image: IMAGE_URLS.birthdayWishes,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday wishes with cards, messages, and heartfelt celebrations.',
    },
    {
      id: 'bday-6',
      title: 'Party Games',
      image: IMAGE_URLS.partyGames,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Party games with fun activities, laughter, and entertainment.',
    },
    {
      id: 'bday-7',
      title: 'Birthday Outfit',
      image: IMAGE_URLS.birthdayOutfit,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday outfit with special clothing, accessories, and celebratory style.',
    },
    {
      id: 'bday-8',
      title: 'Birthday Memories',
      image: IMAGE_URLS.birthdayMemories,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday memories with photo moments, keepsakes, and sentimental value.',
    },
    {
      id: 'bday-9',
      title: 'Birthday Theme',
      image: IMAGE_URLS.birthdayTheme,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday theme with coordinated decorations, colors, and party planning.',
    },
    {
      id: 'bday-10',
      title: 'Birthday Joy',
      image: IMAGE_URLS.birthdayJoy,
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday joy with happiness, celebration, and positive emotions.',
    },
  ];

  const favouritePrompts = mockPrompts.filter(prompt => favourites.includes(prompt.id));

  return (
    <div className="h-full flex flex-col">
      {/* Fixed Top Navigation */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          
          <h1 className="text-xl font-bold text-white flex-1 text-left ml-4">Favourites</h1>
          
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-20">
        {favouritePrompts.length === 0 ? (
          // Empty State
          <div className="flex flex-col items-center justify-center h-full px-6">
            <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6">
              <Heart size={48} className="text-white/40" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">No Favourites Yet</h2>
            <p className="text-white/60 text-center mb-6 max-w-sm">
              Start exploring prompts and add your favourites to see them here
            </p>
            <button
              onClick={onBack}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold transition-all hover:scale-[1.02]"
            >
              Explore Prompts
            </button>
          </div>
        ) : (
          // Favourites Grid
          <div className="px-6 pb-6">
            <div className="grid grid-cols-2 gap-4">
              {favouritePrompts.map((prompt) => (
                <div
                  key={prompt.id}
                  onClick={() => onPromptSelect(prompt)}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden cursor-pointer transition-all hover:bg-white/20 hover:scale-[1.02] border border-white/5"
                >
                  {/* Thumbnail */}
                  <ImageWithFallback
                    src={prompt.image}
                    alt={prompt.title}
                    className="w-full h-48 object-cover"
                  />
                  
                  {/* Title */}
                  <div className="p-4">
                    <h3 className="text-white font-medium text-sm line-clamp-2">
                      {prompt.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavouritesPage;
