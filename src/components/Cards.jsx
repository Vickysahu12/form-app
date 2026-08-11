import React from "react";

const Cards = ({
  students,
  deleteStudent,
  setEditingStudent,
}) => {
  return (
    <section className="min-w-0">
          <div className="mb-3 flex items-end justify-between px-1">
        <div>
          <span className="text-[9px] font-bold tracking-[0.25em] text-[#0c9f94]">
            COHORT
          </span>

          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            All students
          </h2>
        </div>

        <span className="text-[11px] text-slate-400">
          {students.length} total
        </span>
      </div>

      {/* Students */}
      <div className="space-y-2.5">
        {students.map((student) => (
          <article
            key={student.id}
            className="group flex min-h-[92px] items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white/85 px-4 py-4 shadow-[0_6px_20px_rgba(15,23,42,0.035)] transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)]"
          >
            {/* Student Info */}
            <div className="flex min-w-0 items-stretch gap-3">
              {/* Teal Accent */}
              <div className="w-[3px] shrink-0 rounded-full bg-[#18aa9e]" />

              <div className="min-w-0">
                {/* Name + Status */}
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-800">
                    {student.name}
                  </h3>

                  <span
                    className={`
                      rounded-full px-2 py-0.5 text-[9px] font-bold
                      ${
                        student.status === "Completed"
                          ? "bg-[#dff6f2] text-[#087b70]"
                          : student.status === "Active"
                          ? "bg-[#def7ea] text-[#16775d]"
                          : "bg-[#fde7e8] text-[#a23c45]"
                      }
                    `}
                  >
                    {student.status}
                  </span>
                </div>

                {/* Email */}
                <p className="mt-1 max-w-[300px] truncate text-[11px] text-slate-500">
                  {student.email}
                </p>

                {/* Course + Fee */}
                <div className="mt-1 flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                  <span>{student.course}</span>

                  <span className="text-slate-300">·</span>

                  <span>
                    ₹{Number(student.fee).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex shrink-0 gap-1.5">
              <button
                type="button"
                onClick={() => setEditingStudent(student)}
                className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-3 text-[10px] font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => deleteStudent(student.id)}
                className="h-8 rounded-lg border border-red-100 bg-red-50 px-3 text-[10px] font-semibold text-red-500 transition hover:border-red-200 hover:bg-red-100 hover:text-red-600"
              >
                Delete
              </button>
            </div>
          </article>
        ))}

        {/* Empty State */}
        {students.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center">
            <p className="text-sm font-semibold text-slate-600">
              No students yet
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Add your first student using the form.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cards;