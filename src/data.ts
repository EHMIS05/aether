import coreImage from './assets/aether-core.png';
import flowImage from './assets/aether-flow.png';
import linkImage from './assets/aether-link.png';
import visionImage from './assets/aether-vision.png';

export type ProductId = 'core' | 'link' | 'vision' | 'flow';

export type Product = {
  id: ProductId;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  capabilities: string[];
  bestFor: string[];
  accent: string;
};

export const products: Product[] = [
  {
    id: 'core',
    name: 'AETHER CORE',
    category: 'Personal AI Hub',
    price: 1299,
    image: coreImage,
    description:
      'A private intelligence hub that synchronizes research, schedules, creative work, and learning systems across every device.',
    capabilities: ['AI planning', 'Personal knowledge', 'Study systems', 'Workflow automation'],
    bestFor: ['student', 'creator', 'researcher', 'executive'],
    accent: '#7DD3FC',
  },
  {
    id: 'link',
    name: 'AETHER LINK',
    category: 'Smart Neural Earbuds',
    price: 499,
    image: linkImage,
    description:
      'Adaptive neural audio with live translation, context-aware briefings, and focus-tuned acoustic environments.',
    capabilities: ['Live translation', 'Focus audio', 'Voice assistant', 'Meeting summaries'],
    bestFor: ['student', 'commuter', 'consultant', 'traveler'],
    accent: '#A78BFA',
  },
  {
    id: 'vision',
    name: 'AETHER VISION',
    category: 'AR Smart Glasses',
    price: 1899,
    image: visionImage,
    description:
      'Spatial intelligence glasses that layer productivity, design review, guidance, and commerce data into the real world.',
    capabilities: ['Spatial UI', 'AR guidance', 'Design preview', 'Remote collaboration'],
    bestFor: ['designer', 'engineer', 'creator', 'medical'],
    accent: '#7DD3FC',
  },
  {
    id: 'flow',
    name: 'AETHER FLOW',
    category: 'Focus Enhancement Device',
    price: 799,
    image: flowImage,
    description:
      'A biometric focus companion that measures cognitive load and builds personalized rituals for deep work.',
    capabilities: ['Biometrics', 'Deep work', 'Stress control', 'Learning rhythm'],
    bestFor: ['student', 'writer', 'researcher', 'founder'],
    accent: '#A78BFA',
  },
];

export const commerceMetrics = [
  { label: 'Sales Growth', value: '+38.4%', trend: '+12.1%', tone: 'cyan' },
  { label: 'User Retention', value: '86.2%', trend: '+6.8%', tone: 'violet' },
  { label: 'Conversion Rate', value: '14.7%', trend: '+3.4%', tone: 'cyan' },
  { label: 'Recommendation Accuracy', value: '94.1%', trend: '+8.9%', tone: 'violet' },
];

export const revenueData = [42, 51, 64, 71, 86, 103, 126, 148, 173, 201, 238, 284];
export const retentionData = [65, 69, 72, 76, 78, 82, 84, 86];
