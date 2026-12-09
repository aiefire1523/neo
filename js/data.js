(function () {
  const i18n = {
    zh: {
      brand: 'NEO',
      navHome: '首页',
      navJourneys: '游记',
      heroKicker: '旅行档案',
      readPost: '读游记',
      allDestinations: '看全部目的地',
      featuredTitle: '目的地',
      featuredSubtitle: '从城市到荒野，慢慢走。',
      listTitle: '所有游记',
      listSubtitle: '一座城，一段路，一些值得记住的瞬间。',
      filterAll: '全部',
      filterCity: '城市',
      filterNature: '自然',
      tripInfo: '行程信息',
      days: '天数',
      transport: '交通',
      gear: '装备',
      date: '日期',
      location: '地点',
      backToList: '返回游记列表',
      loadError: '文章加载失败，请确认 Markdown 文件是否存在。',
      footer: '© 2026 NEO · 用脚步记录世界'
    },
    en: {
      brand: 'NEO',
      navHome: 'Home',
      navJourneys: 'Journeys',
      heroKicker: 'Travel Journal',
      readPost: 'Read the story',
      allDestinations: 'All destinations',
      featuredTitle: 'Destinations',
      featuredSubtitle: 'From cities to wilderness, slowly.',
      listTitle: 'All journeys',
      listSubtitle: 'A city, a road, and a few moments worth keeping.',
      filterAll: 'All',
      filterCity: 'City',
      filterNature: 'Nature',
      tripInfo: 'Trip details',
      days: 'Days',
      transport: 'Getting around',
      gear: 'Gear',
      date: 'Date',
      location: 'Location',
      backToList: 'Back to all journeys',
      loadError: 'Could not load this story. Please check the Markdown file.',
      footer: '© 2026 NEO · Recording the world on foot'
    }
  };

  const posts = [
    {
      id: 'kyoto',
      cover: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=2000&q=80',
      thumb: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      date: '2025-04-12',
      theme: 'city',
      days: 7,
      transport: { zh: '电车 + 步行', en: 'Train + walking' },
      gear: { zh: '35mm 镜头、轻便背包、雨伞', en: '35mm lens, light daypack, umbrella' },
      name: { zh: '京都', en: 'Kyoto' },
      location: { zh: '日本 · 京都', en: 'Kyoto, Japan' },
      kicker: { zh: '去过的', en: 'Been there' },
      subtitle: { zh: '七天，四座寺庙，一场春雨', en: 'Seven days, four temples, one spring rain' },
      excerpt: {
        zh: '雨把石板路洗得发亮。我们放慢脚步，在一座又一座寺院里，等花开，也等雨停。',
        en: 'Rain polished the stone paths. We slowed down, waiting for blossoms and for the rain to stop, temple after temple.'
      }
    },
    {
      id: 'nagoya',
      cover: 'https://images.pexels.com/photos/2425464/pexels-photo-2425464.jpeg?auto=compress&cs=tinysrgb&w=2000',
      thumb: 'https://images.pexels.com/photos/2425464/pexels-photo-2425464.jpeg?auto=compress&cs=tinysrgb&w=1200',
      date: '2025-11-18',
      theme: 'city',
      days: 4,
      transport: { zh: '新干线 + 地铁', en: 'Shinkansen + subway' },
      gear: { zh: '轻便相机、步行鞋', en: 'Light camera, walking shoes' },
      name: { zh: '名古屋', en: 'Nagoya' },
      location: { zh: '日本 · 爱知', en: 'Aichi, Japan' },
      subtitle: { zh: '四天，一座城，和一顿味噌猪排', en: 'Four days, one city, and a plate of miso katsu' },
      excerpt: {
        zh: '没有京都的人潮，也没有东京的霓虹。名古屋把历史、工厂和味噌的香气，安静地放在同一条街上。',
        en: 'No Kyoto crowds, no Tokyo neon. Nagoya quietly puts history, factories, and the smell of miso on the same street.'
      }
    },
    {
      id: 'iceland',
      cover: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=2000&q=80',
      thumb: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1200&q=80',
      date: '2024-09-03',
      theme: 'nature',
      days: 10,
      transport: { zh: '自驾', en: 'Self-drive' },
      gear: { zh: '防风外套、三脚架、车载充电器', en: 'Windbreaker, tripod, car charger' },
      name: { zh: '冰岛', en: 'Iceland' },
      location: { zh: '冰岛 · 环岛公路', en: 'Iceland · Ring Road' },
      subtitle: { zh: '十天，一圈环岛路，和不停变脸的天空', en: 'Ten days, one ring road, and a sky that never stayed still' },
      excerpt: {
        zh: '风从平原上推过来，瀑布在远处摔成雾。这里的每一段路，都像换了一颗星球。',
        en: 'Wind pushed across the plain and waterfalls broke into mist in the distance. Every stretch of road felt like a different planet.'
      }
    },
    {
      id: 'australia',
      cover: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Duck-billed_platypus_%28Ornithorhynchus_anatinus%29_Scottsdale.jpg/1920px-Duck-billed_platypus_%28Ornithorhynchus_anatinus%29_Scottsdale.jpg',
      thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Duck-billed_platypus_%28Ornithorhynchus_anatinus%29_Scottsdale.jpg/1200px-Duck-billed_platypus_%28Ornithorhynchus_anatinus%29_Scottsdale.jpg',
      date: '2026-01-22',
      theme: 'nature',
      days: 6,
      transport: { zh: '自驾 + 徒步', en: 'Self-drive + walking' },
      gear: { zh: '长焦镜头、防水外套、驱蚊液', en: 'Telephoto lens, rain jacket, insect repellent' },
      name: { zh: '澳大利亚', en: 'Australia' },
      location: { zh: '澳大利亚 · 塔斯马尼亚', en: 'Tasmania, Australia' },
      kicker: { zh: '野生的', en: 'In the wild' },
      subtitle: { zh: '六天，一条河，和一只不肯露面的鸭嘴兽', en: 'Six days, one river, and a platypus that would not show itself' },
      excerpt: {
        zh: '为了在野外看一眼鸭嘴兽，我们飞了九千公里。它在水面下悄悄游过，只留下一圈涟漪。',
        en: 'We flew nine thousand kilometres to see a platypus in the wild. It swam beneath the surface and left only a ring of ripples.'
      }
    }
  ];

  window.SITE_DATA = { i18n: i18n, posts: posts };
})();
