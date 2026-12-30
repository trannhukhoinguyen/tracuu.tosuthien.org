export const docsParentCategories = [
  {
    slug: 'enlighteners',
    name: 'Giác giả',
    description: 'Phật, Bồ tát, Thiền sư, Cư sĩ',
  },
  {
    slug: 'koans',
    name: 'Công án',
    description: 'Các tập Công án nổi tiếng trong lịch sử Thiền tông',
  },
  {
    slug: 'means',
    name: 'Kinh Luận',
    description: 'Kinh, Luận, Ngữ lục',
  },
  {
    slug: 'places',
    name: 'Địa điểm',
    description: 'Thiền viện, Địa danh, Quán chay',
  },
] as const;

/** `icon` is a file name from `src/icons/lucide`. */
export const docsCategories = [
  {
    name: 'Phật và Bồ tát',
    slug: 'buddha-and-bodhisattva',
    parent: 'enlighteners',
    description: 'Buddha and Bodhisattva',
    icon: 'sun',
  },
  {
    name: 'Thiền sư',
    slug: 'master',
    parent: 'enlighteners',
    description: 'Master',
    icon: 'sparkles',
  },
  {
    name: 'Bích Nham Lục',
    slug: 'biyanlu',
    parent: 'koans',
    description: 'Biyanlu',
    icon: 'scroll-text',
  },
  {
    name: 'Thong Dong Lục',
    slug: 'congronglu',
    parent: 'koans',
    description: 'Congronglu',
    icon: 'scroll-text',
  },
  {
    name: 'Tiếng Sáo Thép',
    slug: 'tiediji',
    parent: 'koans',
    description: 'Tiediji',
    icon: 'scroll-text',
  },
  {
    name: 'Vô Môn Quan',
    slug: 'wumenguan',
    parent: 'koans',
    description: 'Wumenguan',
    icon: 'scroll-text',
  },
  {
    name: 'Kinh',
    slug: 'sutra',
    parent: 'means',
    description: 'Sutra',
    icon: 'book-open',
  },
  {
    name: 'Luận',
    slug: 'abhidharma',
    parent: 'means',
    description: 'Abhidharma',
    icon: 'book-open',
  },
  {
    name: 'Ngữ lục',
    slug: 'saying',
    parent: 'means',
    description: 'Saying',
    icon: 'message-circle',
  },
  {
    name: 'Thơ kệ',
    slug: 'gatha',
    parent: 'means',
    description: 'Gatha',
    icon: 'message-circle',
  },
  {
    name: 'Thiền viện',
    slug: 'pagoda',
    parent: 'places',
    description: 'pagoda',
    icon: 'flag',
  },
  {
    name: 'Địa danh',
    slug: 'place',
    parent: 'places',
    description: 'place',
    icon: 'flag',
  },
  {
    name: 'Quán chay',
    slug: 'eatery',
    parent: 'places',
    description: 'eatery',
    icon: 'salad',
  },
] as const;
