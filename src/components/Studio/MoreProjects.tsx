import Image from 'next/image';

const projects = [
  {
    name: 'Dead Drop: Magellan’s Show',
    label: 'Game · Out now',
    art: 'dead-drop',
    color: '#ffca48',
    copy: 'Steal a crate, hijack a drone, or kick a barrel into a patrol. Magellan has a whole harbor to play with.',
    action: 'View on the App Store',
    url: 'https://apps.apple.com/us/app/dead-drop-magellans-show/id6847057058',
  },
  {
    name: 'Pip Off Course',
    label: 'Animated shorts',
    art: 'pip',
    color: '#50dbff',
    copy: 'Can a cat fly with bubble gum? Pip has a pair of goggles and a few ideas worth testing.',
    action: 'Watch Pip on YouTube',
    url: 'https://www.youtube.com/@PipOffCourse',
  },
  {
    name: 'Groombell',
    label: 'Pet care · Dallas–Fort Worth',
    art: 'groombell',
    color: '#65e5bd',
    copy: 'Find a nearby grooming salon or a van that comes to your door. Pick a time that works for you and your pet.',
    action: 'Explore Groombell',
    url: 'https://groombell.com',
  },
];

export default function MoreProjects({ gameOnly = false }) {
  return (
    <section
      id='projects'
      aria-label={gameOnly ? 'Dead Drop' : 'More studio projects'}
      className='w-full max-w-7xl mx-auto scroll-mt-24'
    >
      {!gameOnly && (
        <h2 className='mb-7 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
          More from the studio
        </h2>
      )}
      <div className={gameOnly ? '' : 'grid gap-5 md:grid-cols-3'}>
        {projects.slice(0, gameOnly ? 1 : projects.length).map(p => (
          <a
            key={p.art}
            href={p.url}
            className={
              'group flex rounded-3xl overflow-hidden border border-white/10 bg-[#0E1016] hover:border-white/50 focus-visible:outline-yellow-400 flex-col ' +
              (gameOnly ? 'sm:flex-row sm:items-center' : '')
            }
          >
            <div
              className={
                'relative aspect-square w-full shrink-0 ' +
                (gameOnly ? 'sm:w-1/3' : '')
              }
            >
              <Image
                src={'/cast/' + p.art + '.png'}
                alt=''
                fill
                sizes='(min-width: 768px) 390px, 100vw'
                className='object-cover'
              />
            </div>
            <div className='flex flex-col flex-1 p-6 lg:p-8'>
              <p
                style={{ color: p.color }}
                className='font-mono text-xs uppercase tracking-widest'
              >
                {p.label}
              </p>
              <h3 className='mt-3 font-display text-3xl font-bold uppercase leading-tight'>
                {p.name}
              </h3>
              <p className='mt-3 mb-6 text-[#B5C0D6] leading-relaxed max-w-lg'>
                {p.copy}
              </p>
              <span
                className='mt-auto font-semibold group-hover:underline'
                style={{ color: p.color }}
              >
                {p.action} ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
