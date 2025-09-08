import React, { useState } from 'react';
import { Menu, Heart } from 'lucide-react';
import { Prompt } from '../App';
import { IMAGE_URLS } from '../config/images';
import ImageWithFallback from './ImageWithFallback';

interface HomePageProps {
  onPromptSelect: (prompt: Prompt) => void;
  onMenuToggle: () => void;
  favourites: string[];
  onFavouriteToggle: (promptId: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({
  onPromptSelect,
  onMenuToggle,
  favourites,
  onFavouriteToggle,
}) => {
  const [activeCategory, setActiveCategory] = useState('New');

  const categories = ['New', 'Trending', 'Cinematic', 'Portrait', 'B-Day'];

  // Mock data for prompts - 10 items per category
  const mockPrompts: Prompt[] = [
    // New Category (10 items)
    {
      id: 'new-1',
      title: 'Modern Minimalist',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Modern minimalist design with clean lines, neutral colors, and spacious layout. Focus on simplicity and elegance.',
    },
    {
      id: 'new-2',
      title: 'Abstract Art',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Abstract art composition with vibrant colors, geometric shapes, and dynamic movement. Contemporary artistic style.',
    },
    {
      id: 'new-3',
      title: 'Tech Innovation',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Technology innovation scene with futuristic elements, digital interfaces, and cutting-edge design concepts.',
    },
    {
      id: 'new-4',
      title: 'Urban Architecture',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Urban architecture with modern buildings, city skyline, and contemporary design elements.',
    },
    {
      id: 'new-5',
      title: 'Nature Harmony',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Nature harmony scene with organic elements, natural lighting, and peaceful atmosphere.',
    },
    {
      id: 'new-6',
      title: 'Creative Workshop',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Creative workshop environment with artistic tools, inspiration boards, and creative energy.',
    },
    {
      id: 'new-7',
      title: 'Digital Art',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Digital art creation with pixel-perfect details, vibrant colors, and modern digital aesthetics.',
    },
    {
      id: 'new-8',
      title: 'Fashion Forward',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Fashion forward design with avant-garde styling, bold colors, and innovative fashion concepts.',
    },
    {
      id: 'new-9',
      title: 'Innovation Lab',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Innovation laboratory with scientific equipment, research environment, and breakthrough discoveries.',
    },
    {
      id: 'new-10',
      title: 'Future Vision',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop',
      category: 'New',
      isLocked: true,
      isFavourite: false,
      promptText: 'Future vision with advanced technology, holographic displays, and next-generation innovations.',
    },

    // Trending Category (10 items)
    {
      id: 'trending-1',
      title: 'Viral Style',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      instagramLink: 'https://instagram.com/royalprompts',
      promptText: 'Viral style with trending aesthetics, popular design elements, and social media appeal.',
    },
    {
      id: 'trending-2',
      title: 'Instagram Aesthetic',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Instagram aesthetic with curated colors, perfect composition, and social media optimization.',
    },
    {
      id: 'trending-3',
      title: 'TikTok Trend',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'TikTok trending style with dynamic movement, engaging content, and viral potential.',
    },
    {
      id: 'trending-4',
      title: 'Modern Lifestyle',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Modern lifestyle with contemporary living, stylish interiors, and current trends.',
    },
    {
      id: 'trending-5',
      title: 'Street Fashion',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Street fashion with urban style, casual elegance, and current fashion trends.',
    },
    {
      id: 'trending-6',
      title: 'Digital Nomad',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Digital nomad lifestyle with remote work setup, travel elements, and modern work culture.',
    },
    {
      id: 'trending-7',
      title: 'Wellness Trend',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Wellness trend with healthy lifestyle, mindfulness, and self-care aesthetics.',
    },
    {
      id: 'trending-8',
      title: 'Eco Friendly',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Eco-friendly design with sustainable materials, green living, and environmental consciousness.',
    },
    {
      id: 'trending-9',
      title: 'Minimalist Trend',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Minimalist trend with clean design, simple aesthetics, and decluttered lifestyle.',
    },
    {
      id: 'trending-10',
      title: 'Bold Colors',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop',
      category: 'Trending',
      isLocked: true,
      isFavourite: false,
      promptText: 'Bold colors trend with vibrant palettes, striking contrasts, and eye-catching design.',
    },

    // Cinematic Category (10 items)
    {
      id: 'cinematic-1',
      title: 'Cinematic Portrait',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      instagramLink: 'https://instagram.com/royalprompts',
      promptText: 'Cinematic portrait with dramatic lighting, shallow depth of field, and moody atmosphere. Use golden hour lighting, professional camera settings, and high-end photography style.',
    },
    {
      id: 'cinematic-2',
      title: 'Action Sequence',
      image: 'https://images.unsplash.com/photo-1489599435383-d1f1e6e3c3b8?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Action sequence with dynamic movement, intense lighting, and Hollywood blockbuster style.',
    },
    {
      id: 'cinematic-3',
      title: 'Film Noir',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Film noir style with dramatic shadows, high contrast, and mysterious atmosphere.',
    },
    {
      id: 'cinematic-4',
      title: 'Sci-Fi Scene',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Science fiction scene with futuristic elements, advanced technology, and otherworldly atmosphere.',
    },
    {
      id: 'cinematic-5',
      title: 'Romantic Drama',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Romantic drama with soft lighting, emotional atmosphere, and intimate storytelling.',
    },
    {
      id: 'cinematic-6',
      title: 'Thriller Moment',
      image: 'https://images.unsplash.com/photo-1489599435383-d1f1e6e3c3b8?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Thriller moment with suspenseful lighting, tension, and dramatic composition.',
    },
    {
      id: 'cinematic-7',
      title: 'Epic Battle',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Epic battle scene with grand scale, dramatic lighting, and heroic composition.',
    },
    {
      id: 'cinematic-8',
      title: 'Mystery Scene',
      image: 'https://images.unsplash.com/photo-1489599435383-d1f1e6e3c3b8?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Mystery scene with enigmatic atmosphere, subtle lighting, and intriguing elements.',
    },
    {
      id: 'cinematic-9',
      title: 'Comedy Moment',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Comedy moment with bright lighting, cheerful atmosphere, and humorous composition.',
    },
    {
      id: 'cinematic-10',
      title: 'Horror Scene',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      category: 'Cinematic',
      isLocked: true,
      isFavourite: false,
      promptText: 'Horror scene with dark atmosphere, eerie lighting, and spine-chilling elements.',
    },

    // Portrait Category (10 items)
    {
      id: 'portrait-1',
      title: 'Professional Headshot',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Professional headshot with clean background, corporate style, business attire, neutral lighting, high resolution, LinkedIn profile quality.',
    },
    {
      id: 'portrait-2',
      title: 'Creative Portrait',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Creative portrait with artistic lighting, unique composition, and expressive character.',
    },
    {
      id: 'portrait-3',
      title: 'Fashion Portrait',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Fashion portrait with stylish clothing, runway lighting, and editorial quality.',
    },
    {
      id: 'portrait-4',
      title: 'Casual Portrait',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Casual portrait with natural lighting, relaxed pose, and everyday authenticity.',
    },
    {
      id: 'portrait-5',
      title: 'Artistic Portrait',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Artistic portrait with creative lighting, unique angles, and artistic expression.',
    },
    {
      id: 'portrait-6',
      title: 'Corporate Portrait',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Corporate portrait with professional attire, business environment, and executive quality.',
    },
    {
      id: 'portrait-7',
      title: 'Lifestyle Portrait',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Lifestyle portrait with natural setting, authentic moments, and storytelling elements.',
    },
    {
      id: 'portrait-8',
      title: 'Studio Portrait',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Studio portrait with controlled lighting, professional setup, and polished results.',
    },
    {
      id: 'portrait-9',
      title: 'Environmental Portrait',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Environmental portrait with meaningful background, context, and storytelling.',
    },
    {
      id: 'portrait-10',
      title: 'Character Portrait',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop',
      category: 'Portrait',
      isLocked: true,
      isFavourite: false,
      promptText: 'Character portrait with personality expression, unique features, and individual character.',
    },

    // B-Day Category (10 items)
    {
      id: 'bday-1',
      title: 'Birthday Celebration',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      instagramLink: 'https://instagram.com/royalprompts',
      promptText: 'Birthday celebration scene with colorful balloons, confetti, cake, party decorations, festive atmosphere, warm lighting, joyful mood.',
    },
    {
      id: 'bday-2',
      title: 'Party Decorations',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Party decorations with streamers, balloons, banners, and festive party atmosphere.',
    },
    {
      id: 'bday-3',
      title: 'Birthday Cake',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday cake with candles, frosting, decorations, and celebratory presentation.',
    },
    {
      id: 'bday-4',
      title: 'Gift Giving',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Gift giving moment with wrapped presents, ribbons, and joyful anticipation.',
    },
    {
      id: 'bday-5',
      title: 'Birthday Wishes',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday wishes with cards, messages, and heartfelt celebrations.',
    },
    {
      id: 'bday-6',
      title: 'Party Games',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Party games with fun activities, laughter, and entertainment.',
    },
    {
      id: 'bday-7',
      title: 'Birthday Outfit',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday outfit with special clothing, accessories, and celebratory style.',
    },
    {
      id: 'bday-8',
      title: 'Birthday Memories',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday memories with photo moments, keepsakes, and sentimental value.',
    },
    {
      id: 'bday-9',
      title: 'Birthday Theme',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday theme with coordinated decorations, colors, and party planning.',
    },
    {
      id: 'bday-10',
      title: 'Birthday Joy',
      image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=400&h=400&fit=crop',
      category: 'B-Day',
      isLocked: true,
      isFavourite: false,
      promptText: 'Birthday joy with happiness, celebration, and positive emotions.',
    },
  ];

  const filteredPrompts = activeCategory === 'New' 
    ? mockPrompts 
    : mockPrompts.filter(prompt => prompt.category === activeCategory);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Fixed Top Navigation */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
          >
            <Menu size={24} className="text-white" />
          </button>
          
          <h1 className="text-2xl font-bold text-white">Royal Prompts</h1>
          
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-12">
        {/* Category Tabs */}
        <div className="px-6 mb-6">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold shadow-lg'
                    : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Grid */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-4">
            {filteredPrompts.map((prompt) => (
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
      </div>
    </div>
  );
};

export default HomePage;
