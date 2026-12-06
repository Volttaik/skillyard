import { getCategory } from '../lib/data';
import { cn } from '@/lib/utils';

/** Course cover: the uploaded image, or a designed banner in the category's tone. */
export function CourseVisual({ category, image, seed = '', className, large }: {
  category: string; image?: string; seed?: string; className?: string; large?: boolean;
}) {
  const cat = getCategory(category);
  const Icon = cat.icon;
  if (image) return <img src={image} alt="" className={cn('h-full w-full object-cover', className)} />;
  const n = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0);
  const h = cat.hue;
  const gid = `g-${cat.slug}-${n}`;
  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#111]', className)}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={`hsl(${h} 75% 45%)`} />
            <stop offset="100%" stopColor={`hsl(${(h + 345) % 360} 70% 18%)`} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${gid})`} />
        <circle cx={320 - (n % 60)} cy={60 + (n % 50)} r={150} fill="black" fillOpacity="0.18" />
        <circle cx={320 - (n % 60)} cy={60 + (n % 50)} r={90} fill="black" fillOpacity="0.18" />
        <rect x="-40" y={210 - (n % 30)} width="480" height="140" fill="black" fillOpacity="0.22" transform={`rotate(${-8 + (n % 6)} 200 250)`} />
      </svg>
      <div className={cn('absolute grid place-items-center rounded-[5px] bg-black', large ? 'bottom-6 left-6 h-16 w-16' : 'bottom-3 left-3 h-10 w-10')}>
        <Icon className={cn('text-primary', large ? 'h-7 w-7' : 'h-4 w-4')} />
      </div>
    </div>
  );
}
