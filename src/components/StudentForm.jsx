import React, { useEffect, useState } from "react";

const initialForm = {
  name: "",
  email: "",
  course: "",
  fee: "",
  status: "Active",
};

const StudentForm = ({
  addStudent,
  updateStudent,
  editingStudent,
  setEditingStudent,
}) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course,
        fee: editingStudent.fee,
        status: editingStudent.status,
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.course ||
      !form.fee
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editingStudent) {
      updateStudent({
        ...form,
        id: editingStudent.id,
        fee: Number(form.fee),
      });

      setEditingStudent(null);
    } else {
      addStudent({
        ...form,
        fee: Number(form.fee),
      });
    }

    setForm(initialForm);
  };

  const cancelEdit = () => {
    setEditingStudent(null);
    setForm(initialForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.05)] backdrop-blur-xl sm:p-6"
    >

      <div>
        <span className="text-[9px] font-bold tracking-[0.25em] text-[#0c9f94]">
          {editingStudent ? "UPDATE" : "NEW ENTRY"}
        </span>

        <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
          {editingStudent ? "Edit Student" : "Add student"}
        </h2>

        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          Details bharo aur cohort mein add karo.
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Aarav Sharma"
            value={form.name}
            onChange={handleChange}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#10a99d] focus:bg-white focus:ring-4 focus:ring-[#10a99d]/10"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="aarav@kodr.dev"
            value={form.email}
            onChange={handleChange}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#10a99d] focus:bg-white focus:ring-4 focus:ring-[#10a99d]/10"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Course
          </label>

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-[#10a99d] focus:bg-white focus:ring-4 focus:ring-[#10a99d]/10"
          >
            <option value="">Select course</option>
            <option value="React">React</option>
            <option value="Full Stack">Full Stack</option>
            <option value="Node JS">Node JS</option>
            <option value="Java">Java</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Fee Paid (₹)
          </label>

          <input
            type="number"
            name="fee"
            placeholder="4999"
            value={form.fee}
            onChange={handleChange}
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#10a99d] focus:bg-white focus:ring-4 focus:ring-[#10a99d]/10"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Status
          </label>

          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
              <input
                type="radio"
                name="status"
                value="Active"
                checked={form.status === "Active"}
                onChange={handleChange}
                className="h-3.5 w-3.5 accent-[#0ca99d]"
              />

              <span>Active</span>
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
              <input
                type="radio"
                name="status"
                value="Completed"
                checked={form.status === "Completed"}
                onChange={handleChange}
                className="h-3.5 w-3.5 accent-[#0ca99d]"
              />

              <span>Completed</span>
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
              <input
                type="radio"
                name="status"
                value="Dropped"
                checked={form.status === "Dropped"}
                onChange={handleChange}
                className="h-3.5 w-3.5 accent-[#0ca99d]"
              />

              <span>Dropped</span>
            </label>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <button
          type="submit"
          className="h-11 flex-1 rounded-lg bg-[#0b9f94] px-4 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#078b82] hover:shadow-lg hover:shadow-[#0b9f94]/20 active:translate-y-0"
        >
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

        {editingStudent && (
          <button
            type="button"
            onClick={cancelEdit}
            className="h-11 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default StudentForm;