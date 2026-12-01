import InsightRoll from '../../components/About/InsightRoll';

const insights = [
  'Games for iPhone and Mac',
  'Outbreak: co-op zombie shooter',
  'Marblinco: Robot Run',
  'Unity and Blender',
  'Software engineering graduate',
  'Dallas, Texas',
];

export default function AboutLayout({ children }) {
  return (
    <main className='w-full flex flex-col items-center justify-between'>
      <InsightRoll insights={insights} />
      {children}
    </main>
  );
}
