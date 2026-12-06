import AdminNav from "./AdminNav";

export default function AdminShell({ eyebrow, title, subtitle, actions, children }) {
  return (
    <div className="container-page py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">{eyebrow || "Admin"}</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {subtitle}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>

      <div className="mt-6">
        <AdminNav />
      </div>

      <div className="mt-6">{children}</div>
    </div>
  );
}
