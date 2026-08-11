import React from "react";

const StudentsHeader = ({ students }) => {
  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const totalFees = students.reduce(
    (total, student) => total + Number(student.fee),
    0
  );

  return (
    <section className="relative overflow-hidden rounded-2xl bg-[black] px-6 py-7 text-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] sm:px-8">
      <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[#16b8aa]/10 blur-3xl" />

      <div className="relative">
        <div>
          <span className="text-[10px] font-bold tracking-[0.28em] text-[#18b9aa]">
            KODR COHORT
          </span>

          <h1 className="mt-1 text-3xl font-bold tracking-[-1.5px] sm:text-[38px]">
            Student Manager
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-3">
          <div className="relative pl-4">
            <div className="absolute bottom-0 left-0 top-0 w-[2px] rounded-full bg-[#18b9aa]" />

            <p className="text-2xl font-bold tracking-tight sm:text-[26px]">
              {totalStudents}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">
              Students
            </p>
          </div>

          <div className="relative pl-4">
            <div className="absolute bottom-0 left-0 top-0 w-[2px] rounded-full bg-[#18b9aa]" />

            <p className="text-2xl font-bold tracking-tight sm:text-[26px]">
              {activeStudents}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">
              Active
            </p>
          </div>

          <div className="relative pl-4">
            <div className="absolute bottom-0 left-0 top-0 w-[2px] rounded-full bg-[#18b9aa]" />

            <p className="text-xl font-bold tracking-tight sm:text-[26px]">
              ₹{totalFees.toLocaleString("en-IN")}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">
              Fees Collected
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentsHeader;