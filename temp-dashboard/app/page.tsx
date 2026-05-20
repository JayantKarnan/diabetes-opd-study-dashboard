export default function DiabetesStudyDashboard() {
  const stats = {
    totalSamples: 552,
    averageHbA1c: 8.1,
    averageFBS: 176,
  };

  const pieCards = [
    {
      title: "Simple Sugar Consumption",
      values: ["Yes - 68%", "No - 32%"],
    },
    {
      title: "Exercise Adherence",
      values: [">30 mins - 41%", "<30 mins - 37%", "None - 22%"],
    },
    {
      title: "Fruit Intake",
      values: ["Daily - 24%", "Weekly - 51%", "Rarely - 25%"],
    },
    {
      title: "Diet Counselling Received",
      values: ["Yes - 72%", "No - 28%"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
            Cross-Sectional Study Questionnaire:
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-blue-700 mt-3 leading-snug">
            Dietary Adherence Among Type 2 Diabetes Mellitus Patients Attending Diabetology OPD
          </h2>

          <p className="text-slate-600 mt-5 text-lg">
            Live Research Dashboard for Real-Time Monitoring and Statistical Visualization
          </p>
        </div>


        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200">
            <p className="text-slate-500 text-sm uppercase tracking-wide">
              Total Samples Uploaded
            </p>
            <h3 className="text-5xl font-bold text-blue-700 mt-4">
              {stats.totalSamples}
            </h3>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200">
            <p className="text-slate-500 text-sm uppercase tracking-wide">
              Average HbA1c
            </p>
            <h3 className="text-5xl font-bold text-emerald-600 mt-4">
              {stats.averageHbA1c}%
            </h3>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200">
            <p className="text-slate-500 text-sm uppercase tracking-wide">
              Average FBS
            </p>
            <h3 className="text-5xl font-bold text-rose-600 mt-4">
              {stats.averageFBS} mg/dL
            </h3>
          </div>

        </div>


        {/* CHART SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              HbA1c Distribution Graph
            </h3>

            <div className="h-72 flex items-end gap-4 pt-6">
              {[22, 35, 48, 66, 41, 27].map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-2xl bg-blue-500"
                    style={{ height: `${v * 3}px` }}
                  />
                  <span className="text-sm text-slate-500">
                    {6 + i}%
                  </span>
                </div>
              ))}
            </div>
          </div>


          <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              FBS Value Distribution
            </h3>

            <div className="h-72 flex items-end gap-4 pt-6">
              {[18, 32, 44, 71, 53, 30].map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-2xl bg-emerald-500"
                    style={{ height: `${v * 3}px` }}
                  />
                  <span className="text-sm text-slate-500">
                    {100 + i * 20}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>


        {/* PIE CHART ANALYSIS SECTION */}
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-6">
            Questionnaire Analysis
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {pieCards.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200"
              >
                <h3 className="text-xl font-bold text-slate-800 mb-5">
                  {card.title}
                </h3>

                <div className="space-y-4">
                  {card.values.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-100 rounded-2xl p-4 text-slate-700 font-medium"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </div>


        {/* UPLOAD SECTION */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Upload Weekly Questionnaire PDF Forms
          </h2>

          <p className="text-slate-600 text-lg mb-6 leading-relaxed">
            Project team members can upload scanned PDF forms here. Uploaded forms will be processed using OCR and converted into structured study data automatically.
          </p>

          <div className="border-2 border-dashed border-blue-300 rounded-3xl p-12 text-center bg-blue-50">
            <div className="space-y-4">
              <p className="text-2xl font-semibold text-blue-700">
                Drag & Drop PDF Files
              </p>

              <p className="text-slate-500">
                or click below to upload scanned questionnaire forms
              </p>

              <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl text-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300">
                Upload PDF Forms
              </button>
            </div>
          </div>
        </div>


        {/* IMPROVEMENTS SECTION */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-6">
            Suggested Future Improvements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-lg">
            <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
              Volunteer-wise sample collection leaderboard
            </div>

            <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
              Automatic statistical testing (Chi-square & p-values)
            </div>

            <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
              Export cleaned dataset into Excel/SPSS format
            </div>

            <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
              AI validation for duplicate patient entries
            </div>

            <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
              Weekly growth graphs for sample collection
            </div>

            <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
              PHC-wise analysis and comparison dashboard
            </div>
          </div>
        </div>


        {/* FOOTER */}
        <div className="text-center text-slate-500 py-6">
          Developed for Cross-Sectional Study Data Management & Statistical Visualization
        </div>

      </div>
    </div>
  );
}
