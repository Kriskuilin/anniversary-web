// Helper to generate full media URLs
// Files are served via symlink: public/materials -> 俩人网站素材库
export function getMediaUrl(filename) {
  return `/materials/${filename}`;
}

// Get photo URL — supports both string and {file, caption} formats
export function getPhotoUrl(photo) {
  if (typeof photo === 'string') return `/materials/${photo}`;
  return `/materials/${photo.file}`;
}

// Get photo caption — returns empty string for plain string photos
export function getPhotoCaption(photo) {
  if (typeof photo === 'string') return '';
  return photo.caption || '';
}

// Get thumbnail URL (with ?thumb for server-side resize)
export function getThumbUrl(photo) {
  return getPhotoUrl(photo) + '?thumb';
}

export const heroVideo = '2024.12.21-迪士尼烟花.mp4';
export const heroPoster = '2024.12.21-上海迪斯尼-任丽蓉.jpg';

export const anniversary = {
  startDate: '2023-10-16',
  days: 1000,
};

const timelineEvents = [
  {
    id: 'emei-2023',
    date: '2023.01.05',
    title: '第一次出游 · 峨眉山',
    subtitle: 'First Trip Together — Mount Emei',
    description: '第一次一起出去玩。雪后初霁，金色的阳光洒在峨眉金顶上。',
    isMilestone: true,
    photos: [
      '2023.01.05-任丽蓉-峨眉山朝霞背景.JPG',
      '2023.01.05-任丽蓉-阳光1.JPG',
      '2023.01.05-任丽蓉-阳光2.JPG',
      '2023.01.05-任丽蓉-雪地.JPG',
      '2023.01.05-任丽蓉-雪地1.JPG',
      '2023.01.05-峨眉山-菩萨.JPG',
      '2023.01.05-峨眉山-金顶.JPG',
    ],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'birthday-rong-2023',
    date: '2023.03.30',
    title: '蓉蓉生日',
    subtitle: "Rong's Birthday",
    description: '陪你过的第一个生日。',
    isMilestone: true,
    photos: ['2023.03.30-任丽蓉生日.jpg'],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'jianmen-2023',
    date: '2023.09.01',
    title: '剑门关之旅',
    subtitle: 'Adventure at Jianmen Pass',
    description: '和朋友一起，山水间的欢笑。',
    isMilestone: false,
    photos: ['2023.09.01-去剑门关游玩和朋友一起的合照.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'dujiangyan-2023',
    date: '2023.09.17',
    title: '都江堰',
    subtitle: 'Dujiangyan Escape',
    description: '考完教资后，第一次真正意义上两个人的旅行。',
    isMilestone: false,
    photos: ['2023.09.17-考完教资两人单独去都江堰玩.jpg'],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'classroom-2023',
    date: '2023.09.20',
    title: '课堂时光',
    subtitle: 'Classroom Days',
    description: '一起上课的日子。',
    isMilestone: false,
    photos: [
      '2023.09.20-课堂自拍.jpg',
      '2023.09.20-课堂自拍1.jpg',
    ],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'graduation-photo-2023',
    date: '2023.09.26',
    title: '毕业照',
    subtitle: 'Graduation Photos',
    description: '镜头定格的是青春，也是我们。',
    isMilestone: true,
    photos: ['2023.09.26-拍毕业照.jpg'],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'kuilin-birthday-2023',
    date: '2023.09.30',
    title: '奎林生日',
    subtitle: 'First Birthday Together',
    description: '我们在一起过的第一个生日。',
    isMilestone: true,
    photos: ['2023.09.30-曾奎林过生日-我们在一起过的第一个生日.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'meishan-2023',
    date: '2023.10.01',
    title: '眉山游',
    subtitle: 'Meishan Outing',
    description: '说走就走的旅行。',
    isMilestone: false,
    photos: ['2023.10.01-眉山游玩.jpg'],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'daily-commute-2023',
    date: '2023.10.14',
    title: '送你上班',
    subtitle: 'Daily Commute',
    description: '最平凡的日子，因为有你变得不平凡。',
    isMilestone: false,
    photos: ['2023.10.14-曾奎林送任丽蓉上班日常.jpg'],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'official-2023',
    date: '2023.10.16',
    title: '官宣',
    subtitle: 'Officially Us',
    description: '向全世界宣布：我们在一起了。',
    isMilestone: true,
    photos: ['2023.10.16-官宣截图.jpg'],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'school-hill-2023',
    date: '2023.11.28',
    title: '学校后山',
    subtitle: 'School Hill',
    description: '在学校后山留下我们的足迹。',
    isMilestone: false,
    photos: [
      '2023.11.28-学校后山合照.JPG',
      '2023.11.28-学校后山合照1.JPG',
      '2023.11.28-学校后山合照2.JPG',
      '2023.11.28-学校后山合照4.JPG',
    ],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'laibaotuo-2023',
    date: '2023.11.29',
    title: '来宝沱',
    subtitle: 'Laibaotuo',
    description: '一起看过的风景，都是最美的。',
    isMilestone: false,
    photos: [
      '2023.11.29-合照-来宝沱.JPG',
      '2023.11.29-合照-来宝沱1.JPG',
      '2023.11.29-合照-来宝沱2.JPG',
    ],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'newyear-2024',
    date: '2024.01.01',
    title: '第一次跨年',
    subtitle: 'First New Year',
    description: '在新年的钟声里，许下关于我们的愿望。',
    isMilestone: true,
    photos: ['2024.01.01-第一次跨年.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'panda-2024',
    date: '2024.01.17',
    title: '熊猫基地 & 青羊宫',
    subtitle: 'Panda Base & Qingyang Palace',
    description: '看你看到熊猫时开心的样子。',
    isMilestone: false,
    photos: [
      '2024.01.17-熊猫基地游玩.jpg',
      '2024.01.17-青羊宫游玩.jpg',
    ],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'first-snow-2024',
    date: '2024.01.24',
    title: '初雪',
    subtitle: 'First Snow',
    description: '第一次一起看雪，整个世界都安静了。',
    isMilestone: true,
    photos: ['2024.01.24-第一次看初雪.jpg'],
    videos: [],
    color: '#FFFFFF'
  },
  {
    id: 'meet-parents-2024',
    date: '2024.02.15',
    title: '见家长',
    subtitle: 'Meeting the Family',
    description: '重要的时刻，因为认真，所以坚定。',
    isMilestone: true,
    photos: [
      '2024.02.15-曾奎林第一次去任丽蓉家.jpg',
      '2024.02.17-任丽蓉第一次到曾奎林家.jpg',
    ],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'cherry-blossom-2024',
    date: '2024.03.11',
    title: '樱花季',
    subtitle: 'Cherry Blossom Season',
    description: '樱花树下的你，比花还好看。',
    isMilestone: false,
    photos: [
      '2024.03.11-任丽蓉-樱花半身.JPG',
      '2024.03.11-任丽蓉-樱花特写.JPG',
      '2024.03.11-任丽蓉-樱花特写1.JPG',
      '2024.03.11-合照.JPG',
    ],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'new-car-2024',
    date: '2024.03.14',
    title: '提车',
    subtitle: 'New Car Day',
    description: '属于我们的第一辆车，从此我们的世界更大了。',
    isMilestone: true,
    photos: [
      '2024.03.14-提车上牌.jpg',
      '2024.03.30-开车日常.jpg',
    ],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'rong-birthday-2024',
    date: '2024.03.26',
    title: '蓉蓉生日 2024',
    subtitle: "Rong's Birthday 2024",
    description: '又一年生日，我的祝福比去年更多。',
    isMilestone: false,
    photos: ['2024.03.26-任丽蓉过生日.jpg'],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'beihai-roadtrip-2024',
    date: '2024.04.11',
    title: '北海自驾',
    subtitle: 'Beihai Road Trip',
    description: '开着我们的车，去我们想去的地方。',
    isMilestone: false,
    photos: ['2024.04.11-北海自驾.jpg'],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'zoo-2024',
    date: '2024.04.22',
    title: '成都动物园',
    subtitle: 'Chengdu Zoo',
    description: '和你一起，重新发现这个世界的有趣。',
    isMilestone: false,
    photos: ['2024.04.22-成都动物园.jpg'],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'siguniang-2024',
    date: '2024.04.28',
    title: '四姑娘山',
    subtitle: 'Four Girls Mountain',
    description: '在雪山脚下，自然的美和你的美，都让人屏息。',
    isMilestone: true,
    photos: [
      '2024.04.28-任丽蓉-与小牛合照.JPG',
      '2024.04.28-任丽蓉-大头特写.JPG',
      '2024.04.28-任丽蓉-雪山下.JPG',
      '2024.04.28-合照.JPG',
      '2024.04.28-四姑娘山远景.JPG',
      '2024.04.28-曾奎林-雪山下.JPG',
      '2024.04.28-雪山下合照.JPG',
    ],
    videos: [],
    color: '#FFFFFF'
  },
  {
    id: 'move-house-2024',
    date: '2024.05.14',
    title: '搬家日',
    subtitle: 'Moving Day',
    description: '和朋友一起做饭，新的家，新的开始。',
    isMilestone: false,
    photos: ['2024.05.14-搬家和朋友做饭.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'outdoor-portrait-2024',
    date: '2024.06.04',
    title: '户外写真',
    subtitle: 'Outdoor Portrait',
    description: '镜头里的你，每一个角度都很美。',
    isMilestone: false,
    photos: [
      '2024.06.04-任丽蓉-全景.JPG',
      '2024.06.04-任丽蓉-挥拳.JPG',
      '2024.06.04-任丽蓉-敬礼.JPG',
      '2024.06.04-任丽蓉-河边.JPG',
      '2024.06.04-任丽蓉-特写.JPG',
      '2024.06.04-任丽蓉-门前.JPG',
      '2024.06.04-合照.JPG',
    ],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'indoor-portrait-2024',
    date: '2024.07.23',
    title: '居家时光',
    subtitle: 'Home Sweet Home',
    description: '日常的甜蜜，是沙发、零食和你。',
    isMilestone: false,
    photos: [
      '2024.07.23-任丽蓉-口红.JPG',
      '2024.07.23-任丽蓉-沙发.JPG',
      '2024.07.23-任丽蓉-美照.JPG',
      '2024.07.23-任丽蓉-零食.JPG',
      '2024.07.23-任丽蓉-鲜花.JPG',
      '2024.07.23-合照.JPG',
      '2024.07.23-曾奎林-勺子.JPG',
      '2024.07.23-曾奎林-小熊.JPG',
      '2024.07.23-曾奎林-看书.JPG',
    ],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'xinglong-lake-2024',
    date: '2024.08.12',
    title: '兴隆湖日落',
    subtitle: 'Sunset at Xinglong Lake',
    description: '湖边的日落，和你一起看，才叫浪漫。',
    isMilestone: false,
    photos: ['2024.08.12-兴隆湖日落.jpg'],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'beijing-2024',
    date: '2024.08.27',
    title: '北京之旅',
    subtitle: 'Beijing Adventure',
    description: '天安门、长城、天坛……和你一起走过首都的每一个角落。',
    isMilestone: true,
    photos: [
      '2024.08.27-任丽蓉-人民大会堂.jpg',
      '2024.08.27-任丽蓉-八达岭长城.jpg',
      '2024.08.27-任丽蓉-天坛.jpg',
      '2024.08.27-任丽蓉-奥林匹克公园.jpg',
      '2024.08.27-任丽蓉-颐和园.jpg',
      '2024.08.27-北京收费站.jpg',
      '2024.08.27-合照-刚到北京.jpg',
      '2024.08.27-合照-天坛.jpg',
      '2024.08.27-合照-天安门城楼.jpg',
      '2024.08.27-合照-水立方.jpg',
      '2024.08.27-天安门广场.jpg',
      '2024.08.27-曾奎林-人民大会堂.jpg',
      '2024.08.27-曾奎林-八达岭长城.jpg',
    ],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'park-flowers-2024',
    date: '2024.11.18',
    title: '人民公园',
    subtitle: "People's Park",
    description: '花开的日子，和你一起散步。',
    isMilestone: false,
    photos: ['2024.11.18-人民公园拍花.jpg'],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'camping-2024',
    date: '2024.11.30',
    title: '公园露营',
    subtitle: 'Park Camping',
    description: '城市里的露营，因为有你，一样有星空。',
    isMilestone: false,
    photos: ['2024.11.30-公园露营.jpg'],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'concert-2024',
    date: '2024.12.01',
    title: '第一次演唱会',
    subtitle: 'First Concert Together',
    description: '音乐和灯光，还有身边的你。',
    isMilestone: true,
    photos: ['2024.12.01-第一次看演唱会.jpg'],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'shanghai-2024',
    date: '2024.12.20',
    title: '上海 · 迪士尼',
    subtitle: 'Shanghai Disneyland',
    description: '外滩的夜，迪士尼的烟花。童话般的旅程，因为有你才完整。',
    isMilestone: true,
    photos: [
      '2024.12.20-任丽蓉上海外滩.jpg',
      '2024.12.20-合照上海外滩.jpg',
      '2024.12.21-上海迪士尼-合照.jpg',
      '2024.12.21-上海迪斯尼-任丽蓉.jpg',
    ],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'sanxingdui-2025',
    date: '2025.01.04',
    title: '三星堆',
    subtitle: 'Sanxingdui Museum',
    description: '一起探索古蜀文明的神秘。',
    isMilestone: false,
    photos: [
      '2025.01.04-三星堆-任丽蓉.jpg',
      '2025.01.04-三星堆鸟-任丽蓉.jpg',
    ],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'strawberry-2025',
    date: '2025.01.15',
    title: '冬日草莓',
    subtitle: 'Winter Strawberries',
    description: '冬天最大的草莓，要和你分享。',
    isMilestone: false,
    photos: ['2025.01.15-吃大草莓-任丽蓉.jpg'],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'teeth-2025',
    date: '2025.01.19',
    title: '拔牙日',
    subtitle: 'Brave Girl',
    description: '一次拔四颗牙，你是最勇敢的女孩。',
    isMilestone: false,
    photos: ['2025.01.19-任丽蓉-一次拔4颗牙.jpg'],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'spring-couplets-2025',
    date: '2025.01.25',
    title: '写春联',
    subtitle: 'Spring Couplets',
    description: '一起写下新年的祝福。',
    isMilestone: false,
    photos: ['2025.01.25-写春联.jpg'],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'leshan-snack-2025',
    date: '2025.02.03',
    title: '乐山糖葫芦',
    subtitle: 'Leshan Treats',
    description: '拔丝糖葫芦的甜。',
    isMilestone: false,
    photos: ['2025.02.03-任丽蓉-乐山拔丝糖葫芦.jpg'],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'sunglasses-2025',
    date: '2025.02.21',
    title: '杨紫同款墨镜',
    subtitle: 'New Sunglasses',
    description: '戴上墨镜的你，酷酷的。',
    isMilestone: false,
    photos: ['2025.02.21-任丽蓉-杨紫同款墨镜拿下.jpg'],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'xinglong-again-2025',
    date: '2025.05.01',
    title: '再游兴隆湖',
    subtitle: 'Xinglong Lake Again',
    description: '同样的地方，不同的季节，一样的你。',
    isMilestone: false,
    photos: ['2025.05.01-任丽蓉-再游兴隆湖.jpg'],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'zhonghuan-2025',
    date: '2025.05.26',
    title: '中环广场',
    subtitle: 'Zhonghuan Plaza',
    description: '城市里的约会日。',
    isMilestone: false,
    photos: ['2025.05.26-中环广场-合照.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'guitar-2025',
    date: '2025.06.02',
    title: '弹吉他',
    subtitle: 'Guitar Time',
    description: '你弹吉他的样子，安静又迷人。',
    isMilestone: false,
    photos: ['2025.06.02-任丽蓉-弹吉他.jpg'],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'jiuzhaigou-2025',
    date: '2025.08.16',
    title: '九寨沟 · 三江源',
    subtitle: 'Jiuzhaigou & Sanjiangyuan',
    description: '人间仙境，水色斑斓。和你一起看过最美的水。',
    isMilestone: true,
    photos: [
      '2025.08.16-任丽蓉-头发飘逸.jpg',
      '2025.08.16-任丽蓉-河边美照.jpg',
      '2025.08.16-合照-三江源.jpg',
      '2025.08.16-合照-九寨沟大巴车上.JPG',
    ],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'tanghulu-2025',
    date: '2025.09.30',
    title: '秋日糖葫芦',
    subtitle: 'Autumn Tanghulu',
    description: '秋天的第一串糖葫芦。',
    isMilestone: false,
    photos: [
      '2025.09.30-任丽蓉-糖葫芦.JPG',
      '2025.09.30-合照.jpg',
    ],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'kuilin-bday-2025',
    date: '2025.10.07',
    title: '奎林生日 2025',
    subtitle: "Kuilin's Birthday 2025",
    description: '又一年，有你陪伴的生日。',
    isMilestone: false,
    photos: ['2025.10.07-曾奎林生日.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'coffee-2025',
    date: '2025.10.20',
    title: '咖啡时光',
    subtitle: 'Coffee Time',
    description: '和你一起的下午茶时光。',
    isMilestone: false,
    photos: ['2025.10.20-任丽蓉-囊咖啡.jpg'],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'taipei-snow-2025',
    date: '2025.11.20',
    title: '台北下了雪',
    subtitle: 'Snow in Taipei',
    description: '你说台北下了雪，我说那是我想你的季节。',
    isMilestone: false,
    photos: ['2025.11.20-任丽蓉-台北下了雪.jpg'],
    videos: [],
    color: '#FFFFFF'
  },
  {
    id: 'morning-run-2025',
    date: '2025.11.27',
    title: '早起跑操',
    subtitle: 'Morning Run',
    description: '生活的小事，因为一起做，变成了仪式。',
    isMilestone: false,
    photos: ['2025.11.27-早起跑操.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'new-car-2025',
    date: '2025.12.23',
    title: '提新车',
    subtitle: 'New Car 2025',
    description: '我们的日子越来越好。',
    isMilestone: true,
    photos: ['2025.12.23-合照-提新车.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'newyear-2026',
    date: '2026.01.01',
    title: '跨年 2026',
    subtitle: 'New Year 2026',
    description: '每一个一起跨的年，都很珍贵。',
    isMilestone: false,
    photos: ['2026.01.01-跨年.jpg'],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'leshan-buddha-2026',
    date: '2026.01.04',
    title: '乐山大佛',
    subtitle: 'Leshan Giant Buddha',
    description: '在大佛脚下，许下我们的心愿。',
    isMilestone: false,
    photos: ['2026.1.04-合照-乐山大佛.jpg'],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'wenshu-2026',
    date: '2026.01.12',
    title: '文殊坊',
    subtitle: 'Wenshu District',
    description: '成都的每一个角落，都有我们的足迹。',
    isMilestone: false,
    photos: ['2026.01.12-任丽蓉-文殊坊.jpg'],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'wuliangye-2026',
    date: '2026.01.26',
    title: '五粮液 · 李庄',
    subtitle: 'Wuliangye & Lizhuang',
    description: '宜宾古城，酒香不怕巷子深。',
    isMilestone: false,
    photos: [
      '2026.01.26-任丽蓉-五粮液产业园.jpg',
      '2026.01.26-任丽蓉-李庄古镇.jpg',
    ],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'dongbei-2026',
    date: '2026.02.17',
    title: '东北之旅',
    subtitle: 'Dongbei Adventure',
    description: '沈阳、延吉、图们、亚布力……从城市到雪场，我们的足迹遍布东北。',
    isMilestone: true,
    photos: [
      '2026.02.17-任丽蓉-沈阳.jpg',
      '2026.02.18-任丽蓉-延吉网红墙.jpg',
      '2026.02.19-合照-延吉下雪.jpg',
      '2026.02.19-合照-延吉旅拍.jpg',
      '2026.02.20-任丽蓉-图们.jpg',
      '2026.02.20-任丽蓉-图们口岸.jpg',
      '2026.02.23-任丽蓉-骑小马.jpg',
      '2026.02.24-任丽蓉-亚布力滑雪.jpg',
    ],
    videos: [],
    color: '#FFFFFF'
  },
  {
    id: 'anime-expo-2026',
    date: '2026.03.03',
    title: '一人之下原画展',
    subtitle: 'Anime Exhibition',
    description: '共同的爱好，一起去看。',
    isMilestone: false,
    photos: ['2026.03.03-任丽蓉-一人之下原画展.jpg'],
    videos: [],
    color: '#06D6A0'
  },
  {
    id: 'spring-portrait-2026',
    date: '2026.03.09',
    title: '油菜花田',
    subtitle: 'Rapeseed Flowers',
    description: '金色花海中的你，是我见过最美的春天。',
    isMilestone: true,
    photos: [
      '2026.03.09-任丽蓉-棚拍美照1.jpg',
      '2026.03.09-任丽蓉-棚拍美照2.jpg',
      '2026.03.09-任丽蓉-油菜花美照.jpg',
      '2026.03.09-合照-油菜花.jpg',
    ],
    videos: [],
    color: '#FFD166'
  },
  {
    id: 'rong-bday-2026',
    date: '2026.03.30',
    title: '蓉蓉生日 2026',
    subtitle: "Rong's Birthday 2026",
    description: '第三个一起过的生日。',
    isMilestone: false,
    photos: ['2026.03.30-任丽蓉-生日.jpg'],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'xichang-2026',
    date: '2026.05.02',
    title: '西昌 · 沐川',
    subtitle: 'Xichang & Muchuan',
    description: '蓝花楹下的笑容，竹海里的漫步。',
    isMilestone: true,
    photos: [
      '2026.05.02-任丽蓉-西昌蓝花楹.jpg',
      '2026.05.04-任丽蓉-沐川竹海.jpg',
    ],
    videos: [],
    color: '#FFB3BA'
  },
  {
    id: 'pottery-2026',
    date: '2026.05.11',
    title: '手作时光',
    subtitle: 'Pottery Day',
    description: '一起做的盘子，盛满我们的小日子。',
    isMilestone: false,
    photos: ['2026.05.11-任丽蓉-手作盘子.jpg'],
    videos: [],
    color: '#FF8C42'
  },
  {
    id: 'concert-2026',
    date: '2026.06.27',
    title: '回春丹演唱会',
    subtitle: 'Concert Night',
    description: '音乐节拍里，我们的心跳同频。',
    isMilestone: false,
    photos: ['2026.06.27-任丽蓉-回春丹演唱会.jpg'],
    videos: [],
    color: '#EF476F'
  },
  {
    id: 'western-sichuan-2026',
    date: '2026.07.01',
    title: '川西之旅',
    subtitle: 'Western Sichuan',
    description: '折多山、鱼子西、理小路……川西的壮美，有你陪伴是最好的风景。',
    isMilestone: true,
    photos: [
      '2026.07.01-任丽蓉-折多山.jpg',
      '2026.07.01-任丽蓉-鱼子西.jpg',
      '2026.07.02-任丽蓉-理小路.jpg',
    ],
    videos: [],
    color: '#06D6A0'
  },
];

export { timelineEvents };

// Split: events before 2023.10.16 are "前言" (preamble), rest is main timeline
export const preambleEvents = timelineEvents.filter(e => e.date < '2023.10.16');
export const mainEvents = timelineEvents.filter(e => e.date >= '2023.10.16');

export const milestones = mainEvents.filter(e => e.isMilestone);
