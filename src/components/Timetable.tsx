
interface Schedule extends Record<string, string | undefined> {
  [key: string]: string | undefined;
}

const Timetable = () => {
  const programs = [
    {
      package: 'Yoga with Sarah',
      timing: 'LADIES',
      startDate: '26-07-2024',
      endDate: '22-08-2024',
      schedule: {
        Wednesday: '3:00 pm-4:00 pm',
        Thursday: '3:00 pm-4:00 pm',
        Friday: '3:00 pm-4:00 pm'
      },
      color: 'bg-green-500'
    },
    {
      package: 'MMA with Asad',
      timing: 'MIX',
      startDate: '06-08-2024',
      endDate: '31-08-2024',
      schedule: {
        Tuesday: '7:00 pm-8:00 pm',
        Thursday: '7:00 pm-8:00 pm',
        Saturday: '7:00 pm-8:00 pm'
      },
      color: 'bg-red-500'
    },
    {
      package: 'Zumba with Rabia',
      timing: 'LADIES',
      startDate: '15-08-2024',
      endDate: '10-09-2024',
      schedule: {
        Monday: '8:30 am-9:30 am',
        Tuesday: '8:30 am-9:30 am',
        Thursday: '8:30 am-9:30 am'
      },
      color: 'bg-purple-500'
    },
    {
      package: 'Yoga with Farisa New',
      timing: 'LADIES',
      startDate: '26-08-2024',
      endDate: '20-09-2024',
      schedule: {
        Wednesday: '3:00 pm-4:00 pm',
        Thursday: '3:00 pm-4:00 pm',
        Friday: '3:00 pm-4:00 pm'
      },
      color: 'bg-green-600'
    }
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <section id="timetable" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Class <span className="text-orange-500">Timetable</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 bg-orange-500"></div>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Find the perfect class that fits your schedule
          </p>
        </div>

        {/* Desktop Calendar View */}
        <div className="hidden overflow-x-auto lg:block">
          <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-2xl">
            <table className="w-full border-collapse">
              {/* Header Row */}
              <thead>
                <tr className="text-orange-500 bg-gray-800">
                  <th className="p-4 text-left font-bold border-r border-gray-600 min-w-[150px]">Package</th>
                  <th className="p-4 text-center font-bold border-r border-gray-600 min-w-[100px]">Timing</th>
                  <th className="p-4 text-center font-bold border-r border-gray-600 min-w-[120px]">Start Date</th>
                  <th className="p-4 text-center font-bold border-r border-gray-600 min-w-[120px]">End Date</th>
                  {days.map((day) => (
                    <th key={day} className={`p-4 text-center font-bold min-w-[120px] ${
                      day !== 'Sunday' ? 'border-r border-gray-600' : ''
                    }`}>
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {programs.map((program, index) => (
                  <tr key={index} className="transition-colors border-b border-gray-200 hover:bg-gray-50">
                    {/* Package Name */}
                    <td className={`p-4 ${program.color} text-white font-bold border-r border-gray-200`}>
                      {program.package}
                    </td>
                    
                    {/* Timing */}
                    <td className="p-4 font-semibold text-center text-gray-700 border-r border-gray-200">
                      {program.timing}
                    </td>
                    
                    {/* Start Date */}
                    <td className="p-4 text-center text-gray-600 border-r border-gray-200">
                      {program.startDate}
                    </td>
                    
                    {/* End Date */}
                    <td className="p-4 text-center text-gray-600 border-r border-gray-200">
                      {program.endDate}
                    </td>
                    
                    {/* Days Schedule */}
                    {days.map((day) => (
                      <td key={day} className={`p-4 text-center border-gray-200 ${
                        day !== 'Sunday' ? 'border-r' : ''
                      } ${day === 'Sunday' ? 'bg-gray-100' : ''}`}>
                        {day === 'Sunday' ? (
                          <span className="text-sm italic text-gray-400">Holiday</span>
                        ) : (program.schedule as Schedule)[day] ? (
                          <div className="px-2 py-1 text-sm font-semibold text-gray-800 bg-gray-100 rounded"> 
                            {program.schedule[day]}
                          </div>
                        ) : (
                          <span className="text-gray-300">-</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile View */}
        <div className="space-y-6 lg:hidden">
          {programs.map((program, index) => (
            <div key={index} className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-lg">
              {/* Program Header */}
              <div className={`${program.color} text-white p-4`}>
                <h3 className="mb-2 text-lg font-bold">{program.package}</h3>
                <div className="flex justify-between text-sm">
                  <span>Type: {program.timing}</span>
                  <span>{program.startDate} - {program.endDate}</span>
                </div>
              </div>
              
              {/* Schedule Grid */}
              <div className="p-4">
                <div className="grid grid-cols-2 gap-3">
                  {days.map((day) => (
                    <div key={day} className={`p-3 rounded-lg border ${
                      day === 'Sunday' ? 'bg-gray-100 border-gray-200' : 'bg-white border-gray-200'
                    }`}>
                      <div className="mb-1 text-sm font-semibold text-gray-800">{day}</div>
                      {day === 'Sunday' ? (
                        <span className="text-xs italic text-gray-400">Holiday</span>
                      ) : (program.schedule as Schedule)[day] ? (
                        <div className="px-2 py-1 text-xs text-gray-600 rounded bg-gray-50">
                          {program.schedule[day]}
                        </div>
                      ) : (
                        <span className="text-xs text-gray-300">-</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="p-6 mt-12 rounded-lg bg-gray-50">
          <h3 className="mb-4 text-lg font-bold text-center text-gray-900">Program Types</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center">
              <div className="w-4 h-4 mr-2 bg-green-500 rounded"></div>
              <span className="text-sm font-medium">Yoga Classes</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 mr-2 bg-red-500 rounded"></div>
              <span className="text-sm font-medium">MMA Training</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 mr-2 bg-purple-500 rounded"></div>
              <span className="text-sm font-medium">Zumba Dance</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 mr-2 bg-gray-300 rounded"></div>
              <span className="text-sm font-medium">Sunday - Holiday</span>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">LADIES:</span> Women-only classes | 
              <span className="ml-2 font-semibold">MIX:</span> Co-ed classes for all genders
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timetable;