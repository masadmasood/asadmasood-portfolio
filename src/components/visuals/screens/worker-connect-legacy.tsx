/** The "before": a dense, desktop-era Java page, recreated generically for the migration comparison. */
const ROWS = [
  ['WC-10421', 'SMITH, JORDAN', 'EMPLOYMENT SVCS', 'ACTIVE', '04/22/2025'],
  ['WC-10418', 'NAIR, PRIYA', 'SKILLS TRAINING', 'REVIEW', '04/21/2025'],
  ['WC-10415', 'BROWN, MARCUS', 'EMPLOYMENT SVCS', 'ASSIGNED', '04/18/2025'],
  ['WC-10402', 'OKAFOR, SAMUEL', 'SKILLS TRAINING', 'ACTIVE', '04/15/2025'],
  ['WC-10399', 'GARCIA, LUCIA', 'SUPPORT SVCS', 'CLOSED', '04/11/2025'],
  ['WC-10391', 'CHEN, WEI', 'EMPLOYMENT SVCS', 'REVIEW', '04/09/2025'],
  ['WC-10388', 'ADEYEMI, TOLU', 'SUPPORT SVCS', 'ACTIVE', '04/08/2025'],
]

export default function WorkerConnectLegacy() {
  return (
    <div className="flex h-full flex-col bg-[#d4d0c8] font-[Tahoma,Verdana,Geneva,sans-serif] text-[12px] text-black">
      <div className="flex items-center justify-between bg-[linear-gradient(90deg,#0a246a,#a6caf0)] px-2 py-1 text-[12px] font-bold text-white">
        Worker Connect - Case Search [Java]
        <span className="flex gap-1">
          {['_', '□', '×'].map((glyph) => (
            <span
              key={glyph}
              className="grid size-[16px] place-items-center bg-[#d4d0c8] text-[10px] text-black shadow-[inset_-1px_-1px_#404040,inset_1px_1px_#fff]"
            >
              {glyph}
            </span>
          ))}
        </span>
      </div>
      <div className="flex gap-4 border-b border-[#808080] px-2 py-1">
        {['File', 'Edit', 'View', 'Search', 'Reports', 'Tools', 'Help'].map((item) => (
          <span key={item}>
            <span className="underline">{item[0]}</span>
            {item.slice(1)}
          </span>
        ))}
      </div>
      <div className="flex gap-1 border-b border-[#808080] px-2 py-1.5">
        {['New', 'Open', 'Save', 'Print', 'Refresh', 'Export'].map((item) => (
          <span key={item} className="bg-[#d4d0c8] px-3 py-0.5 shadow-[inset_-1px_-1px_#404040,inset_1px_1px_#fff]">
            {item}
          </span>
        ))}
      </div>
      <div className="m-3 border border-[#808080] p-3 shadow-[inset_1px_1px_#fff]">
        <p className="-mt-5 mb-1 w-fit bg-[#d4d0c8] px-1">Search Criteria</p>
        <table className="w-full">
          <tbody>
            {[
              ['Case No:', 'Last Name:', 'Program:'],
              ['Status:', 'Coordinator:', 'Date From:'],
            ].map((row, index) => (
              <tr key={index}>
                {row.map((label) => (
                  <td key={label} className="py-1 pr-2">
                    <span className="inline-block w-[90px] text-right">{label}</span>{' '}
                    <span className="inline-block h-[20px] w-[200px] bg-white align-middle shadow-[inset_1px_1px_#404040,inset_-1px_-1px_#fff]" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 flex justify-end gap-2">
          {['Search', 'Clear'].map((item) => (
            <span
              key={item}
              className="w-[80px] bg-[#d4d0c8] py-0.5 text-center shadow-[inset_-1px_-1px_#404040,inset_1px_1px_#fff,0_0_0_1px_#000]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-3 flex-1 bg-white shadow-[inset_1px_1px_#404040,inset_-1px_-1px_#fff]">
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr>
              {['CASE_NO', 'WORKER_NAME', 'PROGRAM_CD', 'STATUS_CD', 'LAST_UPD_DT', 'COORD_ID', 'FLAG'].map((head) => (
                <th key={head} className="border border-[#808080] bg-[#d4d0c8] px-2 py-1 text-left font-normal">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, index) => (
              <tr key={row[0]} className={index === 0 ? 'bg-[#0a246a] text-white' : ''}>
                {[...row, `C${2040 + index}`, index % 3 === 0 ? 'Y' : 'N'].map((cell, cellIndex) => (
                  <td key={cellIndex} className="border border-[#c0c0c0] px-2 py-[5px]">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex gap-1 border-t border-[#808080] px-1 py-1 text-[11px]">
        <span className="flex-1 px-2 shadow-[inset_1px_1px_#808080,inset_-1px_-1px_#fff]">7 record(s) found</span>
        <span className="w-[160px] px-2 shadow-[inset_1px_1px_#808080,inset_-1px_-1px_#fff]">Session: COORD_2040</span>
        <span className="w-[120px] px-2 shadow-[inset_1px_1px_#808080,inset_-1px_-1px_#fff]">v2.3.118</span>
      </div>
    </div>
  )
}
