import { Bookmark, Check, ChevronRight, MapPin, Search } from 'lucide-react'
import { cn } from '@/lib/cn'
import WorkerConnectHeader, { WC_FONT } from './worker-connect-header'

const FILTERS = [
  {
    title: 'Opportunity type',
    options: [
      ['Jobs', true],
      ['Training', true],
      ['Apprenticeships', false],
    ],
  },
  {
    title: 'Schedule',
    options: [
      ['Full-time', true],
      ['Part-time', false],
      ['Evenings', false],
    ],
  },
  {
    title: 'Distance',
    options: [
      ['Within 5 miles', false],
      ['Within 10 miles', true],
      ['Remote', false],
    ],
  },
] as const

const RESULTS = [
  {
    title: 'Customer Service Representative',
    org: 'Northside Logistics',
    place: 'Queens · 3.2 mi',
    tags: ['Full-time', 'Training provided'],
    posted: '2 days ago',
  },
  {
    title: 'Customer Support Training Program',
    org: 'Community Skills Center',
    place: 'Brooklyn · 6.8 mi',
    tags: ['Free', '8 weeks'],
    posted: '4 days ago',
  },
  {
    title: 'Front Desk Associate',
    org: 'Harbor Health Clinic',
    place: 'Manhattan · 7.5 mi',
    tags: ['Full-time', 'Benefits'],
    posted: '1 week ago',
  },
  {
    title: 'Call Center Agent',
    org: 'Metro Utilities Co.',
    place: 'Bronx · 9.1 mi',
    tags: ['Full-time', 'Bilingual'],
    posted: '1 week ago',
  },
]

/** Search results: filters on the left, plain bordered listings on the right; clear, accessible, official. */
export default function WorkerConnectDetail() {
  return (
    <div className="flex h-full flex-col bg-white text-[#1b1b1b]" style={WC_FONT}>
      <WorkerConnectHeader active={1} />
      <div className="px-10 pt-4 text-[12.5px] text-[#005ea2]">
        <span className="underline">Home</span> <ChevronRight size={12} className="inline text-[#71767a]" />{' '}
        <span className="underline">Find Work</span> <ChevronRight size={12} className="inline text-[#71767a]" />{' '}
        <span className="text-[#1b1b1b]">Results</span>
      </div>
      <div className="mx-10 mt-3 flex gap-3">
        <span className="flex flex-1 items-center gap-2 rounded-[4px] border-2 border-[#565c65] px-3 py-2 text-[14px]">
          customer service
        </span>
        <span className="flex w-[240px] items-center gap-2 rounded-[4px] border-2 border-[#565c65] px-3 py-2 text-[14px]">
          <MapPin size={15} className="text-[#71767a]" /> Queens, NY
        </span>
        <span className="flex items-center gap-2 rounded-[4px] bg-[#005ea2] px-5 text-[14px] font-semibold text-white">
          <Search size={16} strokeWidth={2.5} /> Search
        </span>
      </div>

      <div className="mt-5 grid flex-1 grid-cols-[230px_1fr] gap-8 px-10">
        <aside className="space-y-5">
          {FILTERS.map((group) => (
            <div key={group.title}>
              <p className="border-b border-[#dfe1e2] pb-1.5 text-[13.5px] font-bold text-[#162e51]">{group.title}</p>
              <ul className="mt-2 space-y-2">
                {group.options.map(([label, checked]) => (
                  <li key={label} className="flex items-center gap-2.5 text-[13px]">
                    <span
                      className={cn(
                        'grid size-[18px] place-items-center rounded-[2px] border-2',
                        checked ? 'border-[#005ea2] bg-[#005ea2] text-white' : 'border-[#565c65]',
                      )}
                    >
                      {checked && <Check size={12} strokeWidth={3} />}
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <section>
          <p className="text-[13.5px] text-[#3d4551]">
            <span className="font-bold text-[#1b1b1b]">128 results</span> for “customer service” near Queens, NY
          </p>
          <ul className="mt-3 border-t border-[#dfe1e2]">
            {RESULTS.map((result) => (
              <li key={result.title} className="flex items-start justify-between border-b border-[#dfe1e2] py-3.5">
                <div>
                  <p className="text-[16px] font-bold text-[#005ea2] underline decoration-1 underline-offset-2">{result.title}</p>
                  <p className="mt-1 text-[13px] text-[#3d4551]">
                    {result.org} · {result.place}
                  </p>
                  <p className="mt-2 flex gap-2">
                    {result.tags.map((tag) => (
                      <span key={tag} className="rounded-[2px] bg-[#e7f2f8] px-2 py-0.5 text-[11.5px] font-semibold text-[#162e51]">
                        {tag}
                      </span>
                    ))}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 text-[12px] text-[#71767a]">
                  {result.posted}
                  <span className="flex items-center gap-1.5 rounded-[4px] border border-[#565c65] px-2.5 py-1 font-semibold text-[#1b1b1b]">
                    <Bookmark size={13} /> Save
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
